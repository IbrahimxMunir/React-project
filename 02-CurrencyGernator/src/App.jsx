
import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyinfo";

function App() {

    const [amount, setAmount] = useState("");
    const [from, setFrom] = useState("usd");
    const [to, setTo] = useState("inr");
    const [convertedAmount, setConvertedAmount] = useState(0);

    const currencyInfo = useCurrencyInfo(from);

    const options = Object.keys(currencyInfo);

    // Currency Conversion
    const convert = () => {
        if (currencyInfo[to] !== undefined) {
            setConvertedAmount(amount * currencyInfo[to]);
        }
    };

    // Swap Currencies
    const swap = () => {
        setFrom(to);
        setTo(from);
        setAmount(convertedAmount);
        setConvertedAmount(amount);
    };

    return (

        <div
            className="min-h-screen w-full flex items-center justify-center
            bg-cover bg-center bg-no-repeat px-4 py-12"
            style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=2000&q=90')`
            }}
        >

            {/* DARK BACKGROUND OVERLAY */}
            <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-[2px]"></div>


            {/* MAIN CONTAINER */}
            <div className="relative z-10 w-full max-w-lg">

                {/* TOP HEADING */}
                <div className="text-center mb-8">

                    <div className="inline-flex items-center gap-2
                    rounded-full border border-cyan-300/30
                    bg-cyan-400/10 px-4 py-2 mb-5">

                        <span className="h-2 w-2 rounded-full bg-cyan-400
                        animate-pulse"></span>

                        <span className="text-cyan-200 text-xs
                        font-semibold tracking-widest uppercase">
                            Smart Currency Converter
                        </span>

                    </div>

                    <h1 className="text-4xl sm:text-5xl font-extrabold
                    text-white tracking-tight mb-3">

                        Currency <span className="text-cyan-400">
                            Exchange
                        </span>

                    </h1>

                    <p className="text-slate-300 text-sm sm:text-base">
                        Convert your money with ease and simplicity.
                    </p>

                </div>


                {/* CONVERTER CARD */}
                <div className="rounded-3xl border border-white/20
                bg-white/10 backdrop-blur-2xl shadow-2xl
                shadow-black/40 p-5 sm:p-8">

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >

                        {/* FROM INPUT */}
                        <InputBox
                            label="You Send"
                            amount={amount}
                            onAmountChange={(amount) => setAmount(amount)}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setFrom(currency)}
                            selectCurrency={from}
                        />


                        {/* SWAP BUTTON */}
                        <div className="relative flex items-center
                        justify-center my-5">

                            <div className="absolute w-full h-px
                            bg-white/20"></div>

                            <button
                                type="button"
                                onClick={swap}
                                className="relative z-10 flex items-center
                                justify-center gap-2 rounded-full
                                border border-cyan-300/40
                                bg-slate-900 px-6 py-3
                                text-cyan-300 font-semibold
                                shadow-lg shadow-cyan-950/30
                                transition-all duration-300
                                hover:bg-cyan-500 hover:text-white
                                hover:scale-105 hover:shadow-cyan-500/30
                                active:scale-95"
                            >
                                <span className="text-xl">⇅</span>
                                Swap Currencies
                            </button>

                        </div>


                        {/* TO INPUT */}
                        <InputBox
                            label="You Receive"
                            amount={convertedAmount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setTo(currency)}
                            selectCurrency={to}
                            amountDisable
                        />


                        {/* CONVERT BUTTON */}
                        <button
                            type="submit"
                            disabled={currencyInfo[to] === undefined}
                            className="group mt-8 w-full rounded-xl
                            bg-gradient-to-r from-cyan-500
                            via-blue-500 to-indigo-600
                            px-6 py-4 text-white font-bold
                            text-base sm:text-lg
                            shadow-lg shadow-blue-900/40
                            transition-all duration-300
                            hover:-translate-y-1
                            hover:shadow-xl hover:shadow-cyan-500/30
                            hover:brightness-110
                            active:scale-[0.98]
                            disabled:opacity-50 disabled:cursor-not-allowed"
                        >

                            Convert {from.toUpperCase()} to {to.toUpperCase()}

                            <span className="inline-block ml-2
                            transition-transform duration-300
                            group-hover:translate-x-2">
                                →
                            </span>

                        </button>

                    </form>


                    {/* BOTTOM INFORMATION */}
                    <div className="mt-6 pt-5 border-t border-white/15">

                        <div className="flex items-center
                        justify-between text-xs sm:text-sm">

                            <span className="text-slate-300">
                                Selected currencies
                            </span>

                            <span className="text-cyan-300 font-semibold">
                                {from.toUpperCase()} / {to.toUpperCase()}
                            </span>

                        </div>

                        <p className="text-center text-slate-400
                        text-xs mt-5">
                            Currency rates are provided by the exchange
                            rate API.
                        </p>

                    </div>

                </div>


                {/* FOOTER */}
                <p className="text-center text-slate-400
                text-xs mt-7">
                    Designed with React & Tailwind CSS
                    <span className="text-cyan-400"> ✦ </span>
                    Simple. Fast. Reliable.
                </p>

            </div>

        </div>
    );
}

export default App;
 