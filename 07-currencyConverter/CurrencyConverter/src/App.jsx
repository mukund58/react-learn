import React, { useState, useEffect, useRef } from 'react';

// Comprehensive supported currency dataset mapping codes to their visual assets
const CURRENCIES = [
  { code: 'USD', name: 'United States Dollar', flag: '🇺🇸', symbol: '$' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', symbol: '£' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', symbol: 'C$' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', symbol: 'CHF' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', symbol: '¥' },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿', symbol: 'NZ$' }
];

export default function CurrencyConverter() {
  // Core UI Data States
  const [amount, setAmount] = useState('1.00');
  const [fromCurrency, setFromCurrency] = useState(CURRENCIES[0]); // Default: USD
  const [toCurrency, setToCurrency] = useState(CURRENCIES[3]);   // Default: INR
  const [convertedAmount, setConvertedAmount] = useState('0.00');
  const [exchangeRate, setExchangeRate] = useState(null);

  // Network State Handlers
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Dropdown Component Visibility Controllers
  const [isFromOpen, setIsFromOpen] = useState(false);
  const [isToOpen, setIsToOpen] = useState(false);
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');

  // DOM Anchor Nodes for Outside Component Click Interception
  const fromRef = useRef(null);
  const toRef = useRef(null);

  // Uncheck dropdown arrays when clicked outside target container elements
  useEffect(() => {
    function handleClickOutside(event) {
      if (fromRef.current && !fromRef.current.contains(event.target)) setIsFromOpen(false);
      if (toRef.current && !toRef.current.contains(event.target)) setIsToOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live Async Data Layer Callout via the Frankfurter Engine
useEffect(() => {
  const fetchConversionRate = async () => {
    if (fromCurrency.code === toCurrency.code) {
      setConvertedAmount(amount);
      setExchangeRate(1);
      setErrorMessage('');
      return;
    }

    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setConvertedAmount('0.00');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    try {
      // FIXED: Endpoint changed from /v1/latest to /v2/latest to prevent CORS network errors
const response = await fetch(
  `https://api.exchangerate.host/convert?from=${fromCurrency.code}&to=${toCurrency.code}&amount=${numericAmount}`
);

const data = await response.json();
console.log('API Response:', data); // Debugging: Log the API response
setExchangeRate(data.info.rate);
setConvertedAmount(data.result.toFixed(2));
    } catch (err) {
      console.error('API Error:', err);
      setErrorMessage('Failed to resolve current market indices.');
    } finally {
      setIsLoading(false);
    }
  };

  const debounceTimer = setTimeout(() => {
    fetchConversionRate();
  }, 400);

  return () => clearTimeout(debounceTimer);
}, [amount, fromCurrency, toCurrency]);

  // Flip incoming/outgoing currencies array settings instantly
  const handleSwapCurrencies = () => {
    const temporaryPlaceholder = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temporaryPlaceholder);
  };

  // Search Engine Array Iterators
  const filteredFromCurrencies = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(fromSearch.toLowerCase()) ||
      c.name.toLowerCase().includes(fromSearch.toLowerCase())
  );

  const filteredToCurrencies = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(toSearch.toLowerCase()) ||
      c.name.toLowerCase().includes(toSearch.toLowerCase())
  );

  return (
    <div className="max-w-md mx-auto my-8 bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 font-sans">
      {/* Header Info Block */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Currency Converter</h2>
        <p className="text-slate-400 text-sm mt-1">Live market cross rates powered by Frankfurter</p>
      </div>

      {/* Target Base Asset Amount Entry */}
      <div className="mb-5">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Amount
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xl">
            {fromCurrency.symbol}
          </span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-50 text-slate-800 text-xl font-semibold border border-slate-200 rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50/50 transition duration-200"
            placeholder="0.00"
          />
        </div>
      </div>

      {/* Custom Flex Array Target Options Dropdowns */}
      <div className="space-y-4 relative">
        {/* Source Dropdown Menu */}
        <div ref={fromRef} className="relative">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">From</label>
          <button
            type="button"
            onClick={() => { setIsFromOpen(!isFromOpen); setIsToOpen(false); }}
            className="w-full flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 hover:bg-slate-100/80 transition focus:outline-none focus:border-indigo-500"
          >
            <div className="flex items-center space-x-3">
              <span className="text-xl">{fromCurrency.flag}</span>
              <span className="font-semibold text-slate-700">{fromCurrency.code}</span>
              <span className="text-sm text-slate-400 font-normal hidden sm:inline">- {fromCurrency.name}</span>
            </div>
            <svg className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isFromOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isFromOpen && (
            <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden max-h-64 flex flex-col">
              <input
                type="text"
                placeholder="Search currency..."
                value={fromSearch}
                onChange={(e) => setFromSearch(e.target.value)}
                className="p-3 text-sm border-b border-slate-100 focus:outline-none bg-slate-50/50 sticky top-0"
              />
              <div className="overflow-y-auto divide-y divide-slate-50">
                {filteredFromCurrencies.map((currency) => (
                  <button
                    key={currency.code}
                    type="button"
                    onClick={() => { setFromCurrency(currency); setIsFromOpen(false); setFromSearch(''); }}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50/60 transition text-left"
                  >
                    <span className="text-xl">{currency.flag}</span>
                    <span className="font-semibold text-slate-700">{currency.code}</span>
                    <span className="text-xs text-slate-400">{currency.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Position Swap Button Vector */}
        <div className="flex justify-center -my-2 relative z-10">
          <button
            type="button"
            onClick={handleSwapCurrencies}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-md hover:shadow-lg transition transform active:scale-95 duration-150"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
            </svg>
          </button>
        </div>

        {/* Destination Dropdown Menu */}
        <div ref={toRef} className="relative">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">To</label>
          <button
            type="button"
            onClick={() => { setIsToOpen(!isToOpen); setIsFromOpen(false); }}
            className="w-full flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 hover:bg-slate-100/80 transition focus:outline-none focus:border-indigo-500"
          >
            <div className="flex items-center space-x-3">
              <span className="text-xl">{toCurrency.flag}</span>
              <span className="font-semibold text-slate-700">{toCurrency.code}</span>
              <span className="text-sm text-slate-400 font-normal hidden sm:inline">- {toCurrency.name}</span>
            </div>
            <svg className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isToOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isToOpen && (
            <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden max-h-64 flex flex-col">
              <input
                type="text"
                placeholder="Search currency..."
                value={toSearch}
                onChange={(e) => setToSearch(e.target.value)}
                className="p-3 text-sm border-b border-slate-100 focus:outline-none bg-slate-50/50 sticky top-0"
              />
              <div className="overflow-y-auto divide-y divide-slate-50">
                {filteredToCurrencies.map((currency) => (
                  <button
                    key={currency.code}
                    type="button"
                    onClick={() => { setToCurrency(currency); setIsToOpen(false); setToSearch(''); }}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-indigo-50/60 transition text-left"
                  >
                    <span className="text-xl">{currency.flag}</span>
                    <span className="font-semibold text-slate-700">{currency.code}</span>
                    <span className="text-xs text-slate-400">{currency.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Conversion Result Display */}
      <div className="mt-6 p-4 bg-indigo-50 rounded-xl text-center">
        {isLoading ? (
          <p className="text-indigo-600 font-semibold">Calculating...</p>
        ) : errorMessage ? (
          <p className="text-red-500 font-semibold">{errorMessage}</p>
        ) : (
          <p className="text-indigo-700 font-semibold text-lg">
            {amount} {fromCurrency.code} = {convertedAmount} {toCurrency.code}
          </p>
        )}
        {exchangeRate && !isLoading && !errorMessage && (
          <p className="text-sm text-slate-400 mt-1">
            1 {fromCurrency.code} = {exchangeRate.toFixed(4)} {toCurrency.code}
          </p>
        )}
      </div>
    </div>
  );
}