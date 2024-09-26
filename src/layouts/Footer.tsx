/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
const Header = () => {
  return (
    <div>
    <div className="py-20">
      <div className="container max-w-7xl px-5">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
            <div className="h-16 relative">
              <img src="/partners-mega.png" />
            </div>
          </div>
          <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
            <div className="h-16 relative">
              <img src="/partners-hyper.png" />
            </div>
          </div>
          <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
            <div className="h-16 relative">
              <img src="/partners-ultra.png" />
            </div>
          </div>
          <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
            <div className="h-16 relative">
              <img src="/partners-ultimate.png" />
            </div>
          </div>
          <div className="grow shrink basis-0 flex-col justify-center items-center gap-2.5 inline-flex">
            <div className="h-16 relative">
              <img src="/partners-winner.png" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>
      <div className="container flex flex-col">

      </div>
      <div className="container flex flex-col">
      </div>
    </div>
    </div>
  );
};

export default Header;
