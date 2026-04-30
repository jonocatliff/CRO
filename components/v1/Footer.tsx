export default function V1Footer() {
  return (
    <footer className="mt-24 bg-[#1a4d2e] text-white">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4 md:px-10">
        <div className="col-span-2">
          <div className="text-2xl font-bold">
            <span className="text-[#7fc99c]">M</span>
            <span className="text-white">Garden</span>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            Lorem Ipsum available, but the majority have suffered. All the Lorem Ipsum gen
          </p>
        </div>

        <div>
          <div className="text-base font-bold uppercase tracking-wide text-white">
            Get In Touch
          </div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>269 Main Street,</li>
            <li>2nd Block UK,</li>
            <li>support@gmail.com</li>
            <li>+000 (123) 456 88</li>
          </ul>
        </div>

        <div>
          <div className="text-base font-bold uppercase tracking-wide text-white">
            Quick Link
          </div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>About Company</li>
            <li>Popular Services</li>
            <li>Need a Career ?</li>
            <li>Meet Our Team</li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-4 md:mt-4">
          <div className="text-base font-bold uppercase tracking-wide text-white">
            Social
          </div>
          <ul className="mt-4 flex flex-wrap gap-6 text-sm text-white/70">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>YouTube</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
