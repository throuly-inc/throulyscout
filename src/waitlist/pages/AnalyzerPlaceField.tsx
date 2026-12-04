import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { PlacesAddressInput } from '../PlacesAddressInput'

const CITIES = ['Austin', 'Denver', 'Atlanta', 'Phoenix', 'Miami', 'New York']

function matchingCities(query: string): string[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return CITIES.filter((city) => city.toLowerCase().includes(needle))
}

function mapsKeyConfigured(): boolean {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  return typeof key === 'string' && key.trim().length > 0
}

export function AnalyzerPlaceField({
  value,
  onChange,
  onSubmit,
  placeholder = 'City, ZIP or address',
  ariaLabel,
}: {
  value: string
  onChange: (value: string) => void
  onSubmit?: (value: string) => void
  placeholder?: string
  ariaLabel?: string
}) {
  const placesReady = mapsKeyConfigured()
  const matches = useMemo(() => matchingCities(value), [value])
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const showStatic = !placesReady && open && matches.length > 0

  useEffect(() => {
    if (!showStatic) return
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [showStatic])

  function submitTyped() {
    setOpen(false)
    onSubmit?.(value.trim())
  }

  function pick(city: string) {
    onChange(city)
    setOpen(false)
    onSubmit?.(city)
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      if (onSubmit) {
        event.preventDefault()
        submitTyped()
      }
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className="analyzer-place-field" ref={rootRef}>
      {placesReady ? (
        <PlacesAddressInput
          value={value}
          onChange={onChange}
          onSelect={(picked) => onSubmit?.(picked.trim())}
          onEnter={submitTyped}
          placeholder={placeholder}
          ariaLabel={ariaLabel}
          extraSuggestions={matches}
          submitOnEnter
          menuClassName="analyzer-place-menu"
          className="analyzer-place-input"
        />
      ) : (
        <input
          className="analyzer-place-input"
          value={value}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-autocomplete="list"
          aria-expanded={showStatic}
          aria-controls={showStatic ? listId : undefined}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            onChange(event.target.value)
            setOpen(true)
          }}
          onFocus={() => {
            if (value.trim()) setOpen(true)
          }}
          onKeyDown={onKeyDown}
        />
      )}
      {showStatic && (
        <ul className="analyzer-place-menu" id={listId} role="listbox">
          {matches.map((city) => (
            <li key={city} role="presentation">
              <button
                type="button"
                role="option"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => pick(city)}
              >
                {city}
              </button>
            </li>
          ))}
        </ul>
      )}
      <style>{`
        .analyzer-place-field {
          position: relative;
          flex: 1 1 auto;
          min-width: 0;
          width: 100%;
        }
        .analyzer-place-field > div {
          width: 100%;
          min-width: 0;
        }
        .analyzer-place-field input.analyzer-place-input {
          display: block;
          width: 100%;
          min-width: 0;
          margin: 0;
          border: 0;
          border-radius: 0;
          background: transparent;
          box-shadow: none;
          appearance: none;
          font: inherit;
          line-height: inherit;
          color: #12132a;
          padding: 10px 4px;
        }
        .analyzer-place-field input.analyzer-place-input::placeholder {
          color: #8b90a5;
          opacity: 1;
        }
        .analyzer-place-field .analyzer-place-menu {
          position: absolute;
          z-index: 40;
          top: calc(100% + 8px);
          left: 0;
          min-width: 100%;
          width: max-content;
          max-width: min(320px, 80vw);
          margin: 0;
          padding: 6px;
          list-style: none;
          background: #fff;
          color: #12132a;
          border: 0;
          border-radius: 12px;
          box-shadow: 0 12px 32px rgba(18, 19, 42, 0.14);
          text-align: left;
        }
        .analyzer-place-field .analyzer-place-menu button {
          display: block;
          width: 100%;
          margin: 0;
          border: 0;
          background: transparent;
          box-shadow: none;
          text-align: left;
          font: inherit;
          font-weight: 500;
          color: #12132a;
          padding: 9px 10px;
          border-radius: 8px;
          cursor: pointer;
        }
        .analyzer-place-field .analyzer-place-menu button:hover {
          background: #f3f1fb;
        }
        .dd-menu.analyzer-place-menu {
          background: #fff;
          color: #12132a;
          border: 1px solid rgba(18, 19, 42, 0.08);
          box-shadow: 0 12px 32px rgba(18, 19, 42, 0.14);
        }
        .dd-menu.analyzer-place-menu .dd-option {
          color: #12132a;
        }
        .dd-menu.analyzer-place-menu .dd-option:hover,
        .dd-menu.analyzer-place-menu .dd-option.active {
          background: #f3f1fb;
        }
      `}</style>
    </div>
  )
}
