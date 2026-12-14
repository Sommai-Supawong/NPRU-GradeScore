function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) {
  const variants = {
    primary: "bg-black-600 text-white hover:bg-gray-700 active:bg-black-800",
    white: "bg-white text-slate-900 hover:bg-slate-100 active:bg-slate-200",
    outline:
      "border border-slate-300 bg-transparent text-slate-700 hover:bg-slate-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center rounded-xl font-medium transition
        min-h-[44px] min-w-[44px] px-5 py-2.5 text-base
        md:min-h-[38px] md:px-4 md:py-2 md:text-sm
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
