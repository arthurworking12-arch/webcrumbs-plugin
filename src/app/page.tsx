export default function Home() {
  return (
    <div dangerouslySetInnerHTML={{
      __html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Webcrumbs Plugin</title>
    <style>
      @import url(https://fonts.googleapis.com/css2?family=Lato&display=swap);
@import url(https://fonts.googleapis.com/css2?family=Open+Sans&display=swap);
@import url(https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css);

    </style>
  </head>
  <body>
<div id="webcrumbs"><div class="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 text-white"> <div class="max-w-md w-full bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform hover:scale-105 transition-transform duration-300"> <div class="flex flex-col items-center p-8"> <div class="relative h-36 w-36 mb-6 rounded-full overflow-hidden border-4 border-primary-500 shadow-lg transform hover:rotate-3 transition-transform duration-300"> <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a" alt="Profile picture" class="w-full h-full object-cover" keywords="professional, business, portrait, profile"/> </div>  <h1 class="text-2xl md:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent"> Fale com nosso suporte e saiba e tire suas dúvidas. </h1>  <a href="https://wa.me/5500000000000" class="w-full py-4 px-6 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center gap-3 font-bold text-lg shadow-lg transform hover:-translate-y-1 transition-all duration-300"> <i class="fa-brands fa-whatsapp text-2xl"></i> Fale conosco no WhatsApp </a>  </div> </div> </div></div>

    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        content: ["./src/**/*.{html,js}"],
        theme: {"name":"Custom","fontFamily":{"sans":["Open Sans","ui-sans-serif","system-ui","sans-serif","\\"Apple Color Emoji\\"","\\"Segoe UI Emoji\\"","\\"Segoe UI Symbol\\"","\\"Noto Color Emoji\\""]},"extend":{"fontFamily":{"title":["Lato","ui-sans-serif","system-ui","sans-serif","\\"Apple Color Emoji\\"","\\"Segoe UI Emoji\\"","\\"Segoe UI Symbol\\"","\\"Noto Color Emoji\\""],"body":["Open Sans","ui-sans-serif","system-ui","sans-serif","\\"Apple Color Emoji\\"","\\"Segoe UI Emoji\\"","\\"Segoe UI Symbol\\"","\\"Noto Color Emoji\\""]},"colors":{"neutral":{"50":"#f7f7f7","100":"#eeeeee","200":"#e0e0e0","300":"#cacaca","400":"#b1b1b1","500":"#999999","600":"#7f7f7f","700":"#676767","800":"#545454","900":"#464646","950":"#282828"},"primary":{"50":"#f3f1ff","100":"#e9e5ff","200":"#d5cfff","300":"#b7a9ff","400":"#9478ff","500":"#7341ff","600":"#631bff","700":"#611bf8","800":"#4607d0","900":"#3c08aa","950":"#220174","DEFAULT":"#611bf8"}}},"fontSize":{"xs":["9.75px",{"lineHeight":"15.600000000000001px"}],"sm":["11.375px",{"lineHeight":"17.0625px"}],"base":["13px",{"lineHeight":"20.8px"}],"lg":["14.625px",{"lineHeight":"21.9375px"}],"xl":["16.25px",{"lineHeight":"22.75px"}],"2xl":["19.5px",{"lineHeight":"25.35px"}],"3xl":["24.375px",{"lineHeight":"29.25px"}],"4xl":["29.25px",{"lineHeight":"33.637499999999996px"}],"5xl":["39px",{"lineHeight":"42.900000000000006px"}],"6xl":["48.75px",{"lineHeight":"53.62500000000001px"}],"7xl":["58.5px",{"lineHeight":"61.425000000000004px"}],"8xl":["78px",{"lineHeight":"81.9px"}],"9xl":["104px",{"lineHeight":"109.2px"}]},"borderRadius":{"none":"0px","sm":"5px","DEFAULT":"10px","md":"15px","lg":"20px","xl":"30px","2xl":"40px","3xl":"60px","full":"9999px"},"spacing":{"0":"0px","1":"4px","2":"8px","3":"12px","4":"16px","5":"20px","6":"24px","7":"28px","8":"32px","9":"36px","10":"40px","11":"44px","12":"48px","14":"56px","16":"64px","20":"80px","24":"96px","28":"112px","32":"128px","36":"144px","40":"160px","44":"176px","48":"192px","52":"208px","56":"224px","60":"240px","64":"256px","72":"288px","80":"320px","96":"384px","px":"1px","0.5":"2px","1.5":"6px","2.5":"10px","3.5":"14px"}},
        plugins: [],
        important: '#webcrumbs'
    };
    </script>

  </body>
</html>`
    }} />
  )
}
