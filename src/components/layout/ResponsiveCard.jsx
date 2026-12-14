import classic from "../../assets/classic.webp";

function ResponsiveCard() {
  return (
   
   
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-blue-500 shadow-md md:flex-row md:bg-green-500">

        <div className="flex w-full items-center justify-center bg-black/10 p-4 md:w-1/2 md:p-6">
          <img
            className="h-auto max-h-[360px] w-full rounded-lg object-contain"
            src={classic}
            alt="Classic Art"
          />
        </div>


        <div className="flex w-full flex-col items-center justify-center p-6 text-center md:w-1/2 md:items-start md:p-8 md:text-left">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
            Responsive Card
          </h2>
          <p className="mb-6 leading-relaxed text-white/90">
            This is a simple responsive card component.
          </p>
          <button
            type="button"
            className="w-full rounded-lg bg-white px-6 py-2.5 font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 sm:w-auto"
          >
            ดูรายละเอียด
          </button>
        </div>
      </div>

  );
}

export default ResponsiveCard;
