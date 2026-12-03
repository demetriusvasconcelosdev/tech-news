for (const btn of document.querySelectorAll("button"))
  btn.onclick = () => {
    for (const a of document.querySelectorAll("article"))
      a.hidden =
        btn.textContent !== "Tudo" &&
        a.querySelector("small").textContent !== btn.textContent;
  };
