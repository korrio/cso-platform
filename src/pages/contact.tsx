import MainLayout from "@/layouts/MainLayout";

export default function Contact() {
  return (
    <MainLayout>
      <div className="py-6 px-5">
        <div className="container max-w-7xl">
          <div className="text-black text-xl font-light  leading-snug">
            Contact us
          </div>
          <h2 className="text-black text-[40px] font-medium  leading-[44px] mb-2">
            Reach Out
          </h2>
          <p className="mb-4 text-black ck-content text-xl font-light leading-[34px]">
            140 Soi Sukhumvit 4, Khlong Toei Sub-district,  
            Khlong Toei District, Bangkok, 10110 (Thailand) 
          </p>
          <p className="mb-4 text-black ck-content text-xl font-light leading-[34px]">
            Tel: (+66) 2-128-0943 
          </p>
          <p className="mb-4 text-black ck-content text-xl font-light leading-[34px]">
            E-mail: info@malariafreemekong.org 
          </p>
        </div>
      </div>
      <div className="px-5 py-6">
        <div
          className="relative overflow-hidden"
          style={{
            paddingTop: "56.25%",
            maxHeight: "620px",
            }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2831.9170103145025!2d100.55108412730021!3d13.73476147547554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29ee01377c05b%3A0x4cd11fe2a4f8823c!2s140%20Sukhumvit%204%20Alley%2C%20Khwaeng%20Khlong%20Toei%2C%20Khet%20Khlong%20Toei%2C%20Krung%20Thep%20Maha%20Nakhon%2010110!5e1!3m2!1sen!2sth!4v1732286171884!5m2!1sen!2sth"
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
