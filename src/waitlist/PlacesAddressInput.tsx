import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'

const NO_EXTRAS: readonly string[] = []

interface PlacesAddressInputProps {
  value: string
  onChange: (v: string) => void
  onSelect: (address: string) => void
  onEnter?: () => void
  placeholder?: string
  className?: string
  style?: CSSProperties
  autoFocus?: boolean
  ariaLabel?: string
  /** Local labels shown with Google suggestions. Omitted by the seller intake. */
  extraSuggestions?: readonly string[]
  /** Enter submits the typed text instead of the highlighted suggestion. */
  submitOnEnter?: boolean
  menuClassName?: string
}

interface MenuPos {
  top?: number
  bottom?: number
  left: number
  minWidth: number
  up: boolean
}

const DEBOUNCE_MS = 250

/* Plain text input with our own suggestion dropdown, backed by Google's
   headless AutocompleteSuggestion API (data only, no UI). We build the
   list ourselves — reusing Dropdown.tsx's exact positioning technique
   (portal to body, flip upward when there's no room below, close on
   scroll/resize) — instead of Google's PlaceAutocompleteElement widget,
   which repositions its own suggestion list via JS on every open and
   ignores CSS overrides, so it can't be flipped upward from outside.

   No VITE_GOOGLE_MAPS_API_KEY, or the request fails (network, billing,
   bad key), and this silently stays a normal input — same as the
   value/mortgage lookup degrading when no RentCast/Zillow key is set. */
export function PlacesAddressInput({
  value,
  onChange,
  onSelect,
  onEnter,
  placeholder,
  className,
  style,
  autoFocus,
  ariaLabel,
  extraSuggestions,
  submitOnEnter,
  menuClassName,
}: PlacesAddressInputProps) {
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([])
  const [open, setOpen] = useState(false)
  const [extrasOpen, setExtrasOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [pos, setPos] = useState<MenuPos | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const extras = extraSuggestions ?? NO_EXTRAS
  const showExtras = extrasOpen && extras.length > 0
  const showGoogle = open && suggestions.length > 0
  const menuOpen = showGoogle || showExtras

  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null)
  // Bundles the debounced request → response into one billed session per
  // typed query, same as the widget does internally.
  const requestIdRef = useRef(0)

  const close = () => {
    setOpen(false)
    setExtrasOpen(false)
    setPos(null)
    setSuggestions([])
  }

  const fetchSuggestions = (input: string) => {
    if (typeof google === 'undefined' || !google.maps?.importLibrary) return
    const myRequestId = ++requestIdRef.current

    google.maps
      .importLibrary('places')
      .then(({ AutocompleteSuggestion, AutocompleteSessionToken }) => {
        if (myRequestId !== requestIdRef.current) return null
        sessionTokenRef.current ??= new AutocompleteSessionToken()
        return AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input,
          includedRegionCodes: ['us'],
          sessionToken: sessionTokenRef.current,
        })
      })
      .then((res) => {
        if (!res || myRequestId !== requestIdRef.current) return
        setSuggestions(res.suggestions)
        setActive(0)
        setOpen(res.suggestions.length > 0)
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : String(err))
      })
  }

  const handleChange = (v: string) => {
    onChange(v)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!v.trim()) {
      close()
      return
    }
    if (extraSuggestions !== undefined) setExtrasOpen(true)
    debounceRef.current = setTimeout(() => fetchSuggestions(v), DEBOUNCE_MS)
  }

  const chooseExtra = (label: string) => {
    close()
    onChange(label)
    onSelect(label)
  }

  const choose = async (suggestion: google.maps.places.AutocompleteSuggestion) => {
    const prediction = suggestion.placePrediction
    if (!prediction) return
    close()
    const place = prediction.toPlace()
    await place.fetchFields({ fields: ['formattedAddress'] })
    sessionTokenRef.current = null // Selection made — next query starts a fresh billing session.
    if (place.formattedAddress) {
      onChange(place.formattedAddress)
      onSelect(place.formattedAddress)
    }
  }

  // Position against the trigger, flip upward when there's no room below —
  // identical technique to the shared Dropdown component.
  useLayoutEffect(() => {
    if (!menuOpen || !rootRef.current || !menuRef.current) return
    const rect = rootRef.current.getBoundingClientRect()
    const menuWidth = menuRef.current.offsetWidth
    const up = rect.bottom + 260 > window.innerHeight && rect.top > 280
    setPos({
      up,
      left: Math.max(8, Math.min(rect.left, window.innerWidth - menuWidth - 8)),
      minWidth: Math.max(Math.round(rect.width), 260),
      ...(up ? { bottom: Math.round(window.innerHeight - rect.top + 6) } : { top: Math.round(rect.bottom + 6) }),
    })
  }, [menuOpen, suggestions, extras])

  useEffect(() => {
    if (!menuOpen) return
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node
      if (!rootRef.current?.contains(t) && !menuRef.current?.contains(t)) close()
    }
    const onScroll = (e: Event) => {
      if (menuRef.current?.contains(e.target as Node)) return
      close()
    }
    const onResize = () => close()
    document.addEventListener('pointerdown', onPointer)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    },
    [],
  )

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (submitOnEnter) {
        e.preventDefault()
        close()
        onEnter?.()
        return
      }
      if (open && suggestions[active]) {
        e.preventDefault()
        choose(suggestions[active])
      } else if (onEnter) {
        onEnter()
      }
      return
    }
    if (!open) {
      if (e.key === 'Escape' && extrasOpen) {
        e.preventDefault()
        close()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(suggestions.length - 1, a + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(0, a - 1))
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    }
  }

  return (
    <div ref={rootRef} style={{ position: 'relative' }}>
      <input
        className={className}
        style={style}
        placeholder={placeholder}
        value={value}
        autoFocus={autoFocus}
        autoComplete="off"
        aria-label={ariaLabel}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => {
          if (suggestions.length) setOpen(true)
          if (extraSuggestions !== undefined && value.trim()) setExtrasOpen(true)
        }}
      />
      {menuOpen &&
        createPortal(
          <div
            ref={menuRef}
            className={`dd-menu${pos?.up ? ' up' : ''}${menuClassName ? ` ${menuClassName}` : ''}`}
            role="listbox"
            style={
              pos
                ? { top: pos.top, bottom: pos.bottom, left: pos.left, minWidth: pos.minWidth }
                : { visibility: 'hidden', left: 0, top: 0 }
            }
          >
            <div className="dd-options">
              {showExtras &&
                extras.map((label) => (
                  <div
                    key={label}
                    role="option"
                    className="dd-option"
                    onClick={() => chooseExtra(label)}
                  >
                    <span className="dd-option-label">{label}</span>
                  </div>
                ))}
              {suggestions.map((s, i) => (
                <div
                  key={s.placePrediction?.placeId ?? i}
                  role="option"
                  aria-selected={i === active}
                  className={`dd-option${i === active ? ' active' : ''}`}
                  onPointerMove={() => setActive(i)}
                  onClick={() => choose(s)}
                >
                  <span className="dd-option-label">{s.placePrediction?.text.text}</span>
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
      {loadError && extraSuggestions === undefined && (
        <div className="small" style={{ color: 'var(--danger)', marginTop: 4 }}>
          Autocomplete didn't load: {loadError}
        </div>
      )}
    </div>
  )
}
