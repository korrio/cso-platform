import MainLayout from "@/layouts/MainLayout";

export default function Contact() {
  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <div className="text-black text-xl font-light font-['Roboto'] leading-snug">
            Contact us
          </div>
          <h2 className="text-black text-[40px] font-medium font-['Roboto'] leading-[44px] mb-2">
            Reach Out
          </h2>
        </div>
      </div>
      <div className="py-6">
        <div
          className="relative overflow-hidden"
          style={{
            paddingTop: "56.25%",
            maxHeight: "620px",
            }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4950.546924615791!2d100.54520307599591!3d13.739172197583963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29edea246e935%3A0xc636f0e77537771a!2z4LmE4LiK4LiZ4LmI4LiyIOC4o-C4teC4i-C4reC4o-C5jOC4quC5gOC4i-C4qiDguJfguLLguKfguYDguKfguK3guKPguYwg4LmB4LiC4Lin4LiH4Lil4Li44Lih4Lie4Li04LiZ4Li1IOC5gOC4guC4leC4m-C4l-C4uOC4oeC4p-C4seC4mSDguIHguKPguLjguIfguYDguJfguJ7guKHguKvguLLguJnguITguKMgMTAzMzA!5e1!3m2!1sth!2sth!4v1727357689977!5m2!1sth!2sth"
            width="100%"
            height="100%"
            style={{border:0}}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </MainLayout>
  );
}
