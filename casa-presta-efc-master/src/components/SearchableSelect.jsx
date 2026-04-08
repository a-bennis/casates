'use client';

import { Children, cloneElement, isValidElement, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './SearchableSelect.module.css';

const selectMemory = new Map();

function flattenOptions(children) {
  const options = [];

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;

    if (child.type === 'option') {
      const rawValue = child.props.value;
      const value = rawValue ?? (typeof child.props.children === 'string' ? child.props.children : '');
      const label = typeof child.props.children === 'string'
        ? child.props.children
        : String(child.props.children ?? value ?? '');
      options.push({
        value: String(value ?? ''),
        label,
        disabled: !!child.props.disabled,
      });
      return;
    }

    if (child.props?.children) {
      options.push(...flattenOptions(child.props.children));
    }
  });

  return options;
}

function buildChangeEvent(value, name) {
  return {
    target: { value, name },
    currentTarget: { value, name },
  };
}

export default function SearchableSelect({
  children,
  value,
  defaultValue = '',
  onChange,
  disabled,
  required,
  name,
  id,
  className,
  style,
  persistKey,
  persist = true,
}) {
  const pathname = usePathname() || '';
  const optionList = useMemo(() => flattenOptions(children), [children]);
  const firstEnabledValue = optionList.find((opt) => !opt.disabled)?.value ?? '';
  const derivedDefault = defaultValue !== undefined ? String(defaultValue ?? '') : firstEnabledValue;
  const storageKey = useMemo(() => {
    if (!persist) return null;
    const explicitKey = persistKey || name || id || className || 'select';
    return `searchable-select:${pathname}:${explicitKey}`;
  }, [persist, persistKey, name, id, className, pathname]);

  const isControlled = value !== undefined;
  const wrapperRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [internalValue, setInternalValue] = useState(derivedDefault);

  const selectedValue = isControlled ? String(value ?? '') : internalValue;
  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return optionList;
    return optionList.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [optionList, query]);

  const selectedOption = optionList.find((opt) => opt.value === selectedValue);
  const placeholderOption = optionList.find((opt) => opt.disabled && !opt.value);

  useEffect(() => {
    if (!storageKey || !persist) return;
    const fromMemory = selectMemory.get(storageKey);
    const fromStorage = typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) : null;
    const persistedValue = fromMemory ?? fromStorage;
    if (!persistedValue) return;

    const existsInOptions = optionList.some((opt) => opt.value === persistedValue);
    if (!existsInOptions) return;

    if (isControlled) {
      const currentValue = String(value ?? '');
      if (!currentValue && typeof onChange === 'function') {
        onChange(buildChangeEvent(persistedValue, name));
      }
      return;
    }

    setInternalValue(persistedValue);
  }, [storageKey, persist, optionList, isControlled, value, onChange, name]);

  useEffect(() => {
    if (!isControlled) {
      setInternalValue((prev) => (prev ? prev : derivedDefault));
    }
  }, [derivedDefault, isControlled]);

  useEffect(() => {
    if (!storageKey || !persist) return;
    const toSave = selectedValue ?? '';
    if (!toSave) return;
    selectMemory.set(storageKey, toSave);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey, toSave);
    }
  }, [storageKey, persist, selectedValue]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onOutsideClick = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, [isOpen]);

  const handleSelect = (nextValue) => {
    if (disabled) return;
    if (!isControlled) setInternalValue(nextValue);
    if (typeof onChange === 'function') {
      onChange(buildChangeEvent(nextValue, name));
    }
    setIsOpen(false);
    setQuery('');
  };

  const triggerLabel = selectedOption?.label || placeholderOption?.label || 'Sélectionner';

  return (
    <div ref={wrapperRef} className={styles.wrapper} style={style}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        className={`${styles.trigger}${className ? ` ${className}` : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={selectedOption ? styles.value : styles.placeholder}>{triggerLabel}</span>
        <span className={styles.chevron}>▼</span>
      </button>

      {isOpen && !disabled && (
        <div className={styles.menu}>
          <input
            autoFocus
            type="text"
            value={query}
            className={styles.search}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher..."
          />
          <div className={styles.options} role="listbox" aria-label={name || id || 'options'}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <button
                  key={opt.value || `empty-${opt.label}`}
                  type="button"
                  className={`${styles.option}${selectedValue === opt.value ? ` ${styles.optionActive}` : ''}`}
                  onClick={() => handleSelect(opt.value)}
                  disabled={opt.disabled}
                >
                  {opt.label}
                </button>
              ))
            ) : (
              <div className={styles.empty}>Aucun resultat</div>
            )}
          </div>
        </div>
      )}

      <select
        tabIndex={-1}
        aria-hidden="true"
        value={selectedValue}
        required={required}
        name={name}
        onChange={() => {}}
        style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 0, height: 0 }}
      >
        {Children.map(children, (child) => {
          if (!isValidElement(child)) return child;
          return cloneElement(child);
        })}
      </select>
    </div>
  );
}
