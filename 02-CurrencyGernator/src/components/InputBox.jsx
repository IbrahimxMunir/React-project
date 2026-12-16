
function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false
}) {

    return (

        <div className="w-full rounded-2xl
        border border-white/15 bg-slate-950/40
        p-4 sm:p-5 transition-all duration-300
        hover:border-cyan-400/40">

            {/* LABEL */}
            <div className="flex items-center
            justify-between mb-4">

                <label className="text-sm font-semibold
                text-slate-300 tracking-wide">
                    {label}
                </label>

                <span className="text-xs text-cyan-300
                font-medium">
                    Currency Type
                </span>

            </div>


            {/* INPUT AND SELECT */}
            <div className="flex items-center gap-3">

                {/* AMOUNT INPUT */}
                <input
    type="number"
    placeholder="0.00"
    value={amount}
    disabled={amountDisable}
    onChange={(e) =>
        onAmountChange &&
        onAmountChange(e.target.value)
    }
    className="min-w-0 flex-1 w-full
    bg-transparent text-white
    text-2xl sm:text-3xl font-bold
    outline-none placeholder:text-slate-600
    disabled:cursor-not-allowed
    focus:text-cyan-300 transition-colors"
/>


                {/* CURRENCY DROPDOWN */}
                <div className="relative shrink-0">

                    <select
                        value={selectCurrency}
                        disabled={currencyDisable}
                        onChange={(e) =>
                            onCurrencyChange &&
                            onCurrencyChange(e.target.value)
                        }
                        className="appearance-none cursor-pointer
                        rounded-xl border border-white/15
                        bg-slate-800 px-4 py-3 pr-9
                        text-white font-bold text-sm
                        outline-none transition-all duration-300
                        hover:border-cyan-400/60
                        focus:border-cyan-400
                        focus:ring-2 focus:ring-cyan-400/20
                        disabled:cursor-not-allowed"
                    >

                        {currencyOptions.map((currency) => (

                            <option
                                key={currency}
                                value={currency}
                                className="bg-slate-900 text-white"
                            >
                                {currency.toUpperCase()}
                            </option>

                        ))}

                    </select>

                    {/* DROPDOWN ARROW */}
                    <span className="absolute right-3 top-1/2
                    -translate-y-1/2 pointer-events-none
                    text-cyan-400 text-xs">
                        ▼
                    </span>

                </div>

            </div>

        </div>
    );
}

export default InputBox;
