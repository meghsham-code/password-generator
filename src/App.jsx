import "./styles.css";
import { useState, useCallback, useEffect, useRef } from "react";
import { CirclePlus, CircleMinus, Asterisk } from "lucide-react";

function App() {
  // States
  const [password, setPassword] = useState("");

  const [length, setLength] = useState(8);
  const [isLowercaseLetterAllowed, setLowercaseLetterAllowed] = useState(true);
  const [isUppercaseLetterAllowed, setUppercaseLetterAllowed] = useState(true);
  const [isNumberAllowed, setNumberAllowed] = useState(false);
  const [isSymbolsAllowed, setSymbolsAllowed] = useState(false);

  const passwordValueRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let password = "";
    let allowedCharacter = "";

    const allowedUppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const allowedLowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
    const allowedSymbols = `!@#$%^&*_-+`;
    const allowedNumber = "0123456789";

    if (isLowercaseLetterAllowed) allowedCharacter += allowedLowercaseLetters;
    if (isUppercaseLetterAllowed) allowedCharacter += allowedUppercaseLetters;
    if (isNumberAllowed) allowedCharacter += allowedNumber;
    if (isSymbolsAllowed) allowedCharacter += allowedSymbols;

    const allowedCharacterLength = allowedCharacter.length;

    for (let i = 0; i < length; i++)
      password +=
        allowedCharacter[
          Math.floor(Math.random() * 1000) % allowedCharacterLength
        ];

    setPassword(password);
  }, [
    setPassword,
    length,
    isLowercaseLetterAllowed,
    isUppercaseLetterAllowed,
    isNumberAllowed,
    isSymbolsAllowed,
  ]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordValueRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(
    () => passwordGenerator(),
    [
      length,
      isLowercaseLetterAllowed,
      isUppercaseLetterAllowed,
      isNumberAllowed,
      isSymbolsAllowed,
    ],
  );

  return (
    <>
      <div className="flex h-screen w-full items-center justify-center bg-neutral-900 text-white">
        <div className="flex w-200 flex-col gap-5 rounded-2xl bg-neutral-800 p-5">
          <div className="flex h-12 w-full items-center justify-center">
            <div className="mr-5 flex border px-2 text-4xl">
              <Asterisk size={36} color="orange" className="-mx-1.5 p-0" />
              <Asterisk size={36} color="white" className="-mx-1.5 p-0" />
              <Asterisk size={36} color="green" className="-mx-1.5 p-0" />
            </div>
            <h1 className="text-center text-3xl font-bold underline">
              Password Generator
            </h1>
          </div>

          <div className="flex h-12 w-full items-center justify-center">
            <input
              type="text"
              placeholder="password"
              ref={passwordValueRef}
              readOnly
              className="h-full w-9/12 rounded-2xl bg-white pl-2 text-center text-black"
              value={password}
            />
          </div>

          <div className="flex h-24 flex-col items-center justify-center gap-5 border-white py-5">
            <div className="flex w-full items-center justify-center gap-5 text-xl">
              <CircleMinus
                size={40}
                color="#a51d2d"
                onClick={() =>
                  setLength((prev) => (prev > 0 ? prev - 1 : prev))
                }
              />
              <input
                type="range"
                min={4}
                max={48}
                className="curser-pointer w-1/2"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
              <span>Length : {String(length).padStart(2, "0")}</span>
              <CirclePlus
                size={40}
                color="#26a269"
                onClick={() =>
                  setLength((prev) => (prev < 48 ? prev + 1 : prev))
                }
              />
            </div>

            <div className="flex w-full flex-wrap justify-center gap-6 text-xl">
              <label className="flex gap-3">
                <input
                  type="checkbox"
                  onChange={() => setUppercaseLetterAllowed((prev) => !prev)}
                  checked={isUppercaseLetterAllowed}
                />
                Upper-case letters
              </label>

              <label className="flex gap-2">
                <input
                  type="checkbox"
                  onChange={() => setLowercaseLetterAllowed((prev) => !prev)}
                  checked={isLowercaseLetterAllowed}
                />
                Lower-case letters
              </label>

              <label className="flex gap-2">
                <input
                  type="checkbox"
                  onChange={() => setNumberAllowed(!isNumberAllowed)}
                  checked={isNumberAllowed}
                />
                Numbers
              </label>

              <label className="flex gap-2">
                <input
                  type="checkbox"
                  onChange={() => setSymbolsAllowed(!isSymbolsAllowed)}
                  checked={isSymbolsAllowed}
                />
                Symbols
              </label>
            </div>
          </div>
          <div className="flex h-12 w-full items-center justify-center gap-5">
            <button
              onClick={copyPasswordToClipboard}
              className="h-full w-40 rounded-2xl border border-white text-xl font-semibold text-white hover:bg-white hover:text-black"
            >
              Copy
            </button>

            <button
              className="h-full w-40 rounded-2xl border border-white text-xl font-semibold text-white hover:bg-white hover:text-black"
              onClick={() => passwordGenerator()}
            >
              Regenerate
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
