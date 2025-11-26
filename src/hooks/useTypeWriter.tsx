import { useState, useEffect } from "react";

const useTypewriter = (
  texts: string[],
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseTime = 2000
) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const i = loopNum % texts.length;
    const fullText = texts[i];

    let timer: ReturnType<typeof setTimeout>;

    if (typing) {
      timer = setTimeout(
        () => {
          if (isDeleting) {
            setDisplayText(fullText.substring(0, displayText.length - 1));
            if (displayText.length === 0) {
              setIsDeleting(false);
              setLoopNum(loopNum + 1);
            }
          } else {
            setDisplayText(fullText.substring(0, displayText.length + 1));
            if (displayText.length === fullText.length) {
              // Pause before deleting
              setTyping(false);
              setTimeout(() => {
                setIsDeleting(true);
                setTyping(true);
              }, pauseTime);
            }
          }
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [
    displayText,
    isDeleting,
    loopNum,
    texts,
    typingSpeed,
    deletingSpeed,
    pauseTime,
    typing,
  ]);

  return displayText;
};

export default useTypewriter;

// import { useState, useEffect } from "react";

// const useTypewriter = (
//   texts: string[],
//   typingSpeed = 60,
//   deletingSpeed = 40,
//   pauseTime = 1800
// ) => {
//   const [displayText, setDisplayText] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const currentText = texts[index % texts.length];

//     let timer = setTimeout(
//       () => {
//         if (!isDeleting) {
//           setDisplayText(currentText.slice(0, displayText.length + 1));

//           if (displayText.length + 1 === currentText.length) {
//             setTimeout(() => setIsDeleting(true), pauseTime);
//           }
//         } else {
//           setDisplayText(currentText.slice(0, displayText.length - 1));

//           if (displayText.length === 0) {
//             setIsDeleting(false);
//             setIndex((prev) => prev + 1);
//           }
//         }
//       },
//       isDeleting ? deletingSpeed : typingSpeed
//     );

//     return () => clearTimeout(timer);
//   }, [
//     texts,
//     displayText,
//     isDeleting,
//     typingSpeed,
//     deletingSpeed,
//     pauseTime,
//     index,
//   ]);

//   return displayText;
// };

// export default useTypewriter;
