"use client";
function CostumBottom({ Styles, text, onclick }) {
  return (
    <div className={`${Styles}`} onClick={onclick}>
      {text}
    </div>
  );
}

export default CostumBottom;
