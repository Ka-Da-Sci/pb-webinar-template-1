const sections = [
  {
    title: "hero",
    html: `    <section
      id="hero"
      class="relative before:bg-[url('./assets/images/hero-bg.jpg')] pt-5 bg-[rgba(49,57,130,0.7)] before:content-[''] before:bg-no-repeat before:bg-cover before:bg-center before:absolute before:top-[0] before:left-[0] before:w-[100%] before:h-[100%] before:opacity-50 before:-z-10"
    >
      <div
        class="hero container mx-auto flex flex-col flex-wrap-reverse items-center px-[5%] py-[0]"
      >
        <div
          class="webinar-header w-[100%] flex gap-3 flex-col sm:flex-row items-center justify-between pb-[50px]"
        >
          <h1
            id="webinar-title"
            class="webinar-title antialiased font-[Mulish] text-lg md:text-2xl lg:text-4xl font-[900] leading-normal text-left uppercase bg-[linear-gradient(to_right,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_33%,rgba(0,0,0,1)_33%,rgba(0,0,0,1)_66%,rgba(255,255,255,1)_66%,rgba(255,255,255,1)_100%)] text-transparent bg-clip-text"
          >
            webinar
          </h1>
          <a
            class="hero-contact-ph-num antialiased font-[Mulish] text-sm sm:text-base font-bold leading-normal text-left text-[rgba(255,255,255,1)] whitespace-nowrap"
            href="tel:+1-567-890"
            >+1-567-890</a
          >
        </div>
        <div
          id="hero-top"
          class="hero-top flex md:flex-row flex-col gap-16 items-center w-[100%] justify-between"
        >
          <div
            id="hero-top-left"
            class="hero-top-left flex gap-4 flex-col w-[100%] max-w-[519px]"
          >
            <h2
              id="hero-main-phrase"
              class="hero-main-phrase antialiased w-[100%] max-w-[404px] h-[100%] max-h-[190px] font-['Kumbh_Sans'] text-xl md:text-3xl lg:text-[45px] lg:leading-normal font-bold leading-normal text-center md:text-left text-[rgba(255,255,255,1)]"
            >
              A Big Conference and Workshop
            </h2>
            <h3
              id="hero-sub-phrase"
              class="hero-sub-phrase antialiased font-['Kumbh_Sans'] text-xs sm:text-sm font-normal leading-normal text-justify hyphens-auto md:text-left text-[rgba(255,255,255,1)]"
            >
              Forem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis.
            </h3>
            <ul
              id="hero-call-to-action"
              class="[list-style:none] flex gap-4 items-center mt-5 container flex-wrap"
            >
              <li
                id="get-started"
                class="get-started flex items-center justify-center w-[100%] max-w-[150.53px] h-[100%] max-h-[43.7px] p-2 rounded-[20px] bg-[rgba(35,70,255,1)]"
              >
                <a
                  class="font-['Kumbh_Sans'] text-base md:text-lg antialiased font-bold leading-normal text-center text-[rgba(255,255,255,1)] whitespace-nowrap"
                  href="./index.html#more-about-events"
                  >Get Started</a
                >
              </li>
              <li id="watch-guides" class="watch-guides">
                <a
                  class="flex gap-2 items-center whitespace-nowrap"
                  href="./error404.html"
                >
                  <img
                    class="w-[43.2px] h-[43.2px] p-2 rounded-full [box-shadow:0px_1.1px_44px_0px_rgba(0,0,0,0.25)] bg-[rgba(255,255,255,1)]"
                    src="./assets/images/play-video-icon.svg"
                    alt="play-video-icon"
                  />
                  <span
                    class="font-['Kumbh_Sans'] antialiased text-base md:text-lg font-bold leading-normal text-left text-[rgba(255,255,255,1)]"
                    >Watch Guidelines</span
                  >
                </a>
              </li>
            </ul>
          </div>
          <div
            id="hero-top-right"
            class="hero-top-right w-[100%] max-w-[500px] h-[100%] bg-[rgba(230,232,247,1)] bg-cover bg-center bg-no-repeat flex justify-center items-center overflow-hidden rounded-full [aspect-ratio:1/1]"
          >
            <img
              id="hero-main-image"
              class="hero-main-image h-auto w-auto max-h-[100%] max-w-[100%]"
              src="./assets/images/hero-top-right-img.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>`,
    image: "./assets/sections-screenshots/hero.png",
  },
  
  {
    title: "objectives",
    html: `    <section id="objectives" class="pt-[50px]">
      <div
        class="objectives containerer mx-auto px-[5%] py-0 flex flex-wrap gap-6 justify-between"
      >
        <div
          class="objective obj-one m-auto flex-[1_1_300px] max-w-[300px] flex gap-4 flex-col bg-[rgba(230,232,247,1)] rounded-[10.63px]"
        >
          <div
            class="obj-img-div ml-auto mt-4 mr-4 w-[40px] sm:w-[60px] h-[40px] sm:h-[60px] bg-[rgba(45,53,119,1)] [clip-path:polygon(_97.308%_3.688%,97.308%_3.688%,97.28%_3.392%,97.23%_3.1%,97.158%_2.814%,97.064%_2.535%,96.949%_2.265%,96.814%_2.003%,96.659%_1.753%,96.484%_1.514%,96.291%_1.289%,96.079%_1.077%,96.079%_1.077%,95.852%_0.883%,95.612%_0.707%,95.36%_0.551%,95.097%_0.415%,94.825%_0.299%,94.545%_0.204%,94.258%_0.13%,93.965%_0.079%,93.668%_0.049%,93.368%_0.042%,47.092%_0.848%,47.054%_0.844%,47.054%_0.844%,44.149%_1.004%,41.27%_1.335%,38.423%_1.835%,35.617%_2.501%,32.857%_3.331%,30.152%_4.321%,27.51%_5.471%,24.936%_6.777%,22.44%_8.238%,20.027%_9.849%,20.027%_9.849%,17.731%_11.597%,15.554%_13.474%,13.503%_15.472%,11.581%_17.587%,9.793%_19.811%,8.144%_22.139%,6.639%_24.563%,5.282%_27.078%,4.079%_29.677%,3.034%_32.354%,3.034%_32.354%,2.146%_35.117%,1.427%_37.916%,0.877%_40.746%,0.496%_43.598%,0.286%_46.465%,0.245%_49.339%,0.376%_52.213%,0.677%_55.08%,1.149%_57.931%,1.793%_60.759%,1.793%_60.759%,2.609%_63.578%,3.583%_66.337%,4.711%_69.03%,5.989%_71.651%,7.415%_74.194%,8.984%_76.652%,10.693%_79.02%,12.537%_81.291%,14.514%_83.459%,16.619%_85.519%,16.619%_85.519%,18.836%_87.46%,21.154%_89.266%,23.566%_90.934%,26.066%_92.461%,28.647%_93.844%,31.303%_95.079%,34.027%_96.163%,36.814%_97.094%,39.657%_97.867%,42.549%_98.479%,42.549%_98.479%,45.438%_98.921%,48.338%_99.192%,51.241%_99.293%,54.141%_99.224%,57.028%_98.986%,59.897%_98.58%,62.74%_98.008%,65.548%_97.27%,68.314%_96.366%,71.031%_95.298%,71.031%_95.298%,73.652%_94.079%,76.184%_92.709%,78.62%_91.193%,80.955%_89.537%,83.182%_87.745%,85.296%_85.823%,87.29%_83.775%,89.159%_81.607%,90.897%_79.325%,92.497%_76.932%,92.497%_76.932%,93.951%_74.434%,95.248%_71.863%,96.384%_69.227%,97.359%_66.533%,98.169%_63.788%,98.813%_61.001%,99.29%_58.178%,99.596%_55.327%,99.73%_52.456%,99.691%_49.571%,97.308%_3.688%_)] bg-no-repeat bg-cover flex items-center justify-center"
          >
            <img
              class="w-auto h-auto max-w-5 max-h-5"
              src="./assets/images/obj-img-1.svg"
              alt="icon"
            />
          </div>
          <div
            class="obj-txt-div flex gap-4 flex-col justify-center items-center p-8"
          >
            <h2
              class="obj-title antialiased font-['Kumbh_Sans'] text-[1.375rem] font-semibold leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              Expertise
            </h2>
            <p
              class="obj-txt font-['Kumbh_Sans'] antialiased text-sm sm:text-base font-light leading-normal text-center text-[rgba(0,0,0,0.5)]"
            >
              Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis.
            </p>
          </div>
        </div>

        <div
          class="objective obj-two m-auto flex-[1_1_300px] max-w-[300px] flex gap-4 flex-col bg-[rgba(230,232,247,1)] rounded-[10.63px]"
        >
          <div
            class="obj-img-div ml-auto mt-4 mr-4 w-[40px] sm:w-[60px] h-[40px] sm:h-[60px] bg-[rgba(45,53,119,1)] [clip-path:polygon(_97.308%_3.688%,97.308%_3.688%,97.28%_3.392%,97.23%_3.1%,97.158%_2.814%,97.064%_2.535%,96.949%_2.265%,96.814%_2.003%,96.659%_1.753%,96.484%_1.514%,96.291%_1.289%,96.079%_1.077%,96.079%_1.077%,95.852%_0.883%,95.612%_0.707%,95.36%_0.551%,95.097%_0.415%,94.825%_0.299%,94.545%_0.204%,94.258%_0.13%,93.965%_0.079%,93.668%_0.049%,93.368%_0.042%,47.092%_0.848%,47.054%_0.844%,47.054%_0.844%,44.149%_1.004%,41.27%_1.335%,38.423%_1.835%,35.617%_2.501%,32.857%_3.331%,30.152%_4.321%,27.51%_5.471%,24.936%_6.777%,22.44%_8.238%,20.027%_9.849%,20.027%_9.849%,17.731%_11.597%,15.554%_13.474%,13.503%_15.472%,11.581%_17.587%,9.793%_19.811%,8.144%_22.139%,6.639%_24.563%,5.282%_27.078%,4.079%_29.677%,3.034%_32.354%,3.034%_32.354%,2.146%_35.117%,1.427%_37.916%,0.877%_40.746%,0.496%_43.598%,0.286%_46.465%,0.245%_49.339%,0.376%_52.213%,0.677%_55.08%,1.149%_57.931%,1.793%_60.759%,1.793%_60.759%,2.609%_63.578%,3.583%_66.337%,4.711%_69.03%,5.989%_71.651%,7.415%_74.194%,8.984%_76.652%,10.693%_79.02%,12.537%_81.291%,14.514%_83.459%,16.619%_85.519%,16.619%_85.519%,18.836%_87.46%,21.154%_89.266%,23.566%_90.934%,26.066%_92.461%,28.647%_93.844%,31.303%_95.079%,34.027%_96.163%,36.814%_97.094%,39.657%_97.867%,42.549%_98.479%,42.549%_98.479%,45.438%_98.921%,48.338%_99.192%,51.241%_99.293%,54.141%_99.224%,57.028%_98.986%,59.897%_98.58%,62.74%_98.008%,65.548%_97.27%,68.314%_96.366%,71.031%_95.298%,71.031%_95.298%,73.652%_94.079%,76.184%_92.709%,78.62%_91.193%,80.955%_89.537%,83.182%_87.745%,85.296%_85.823%,87.29%_83.775%,89.159%_81.607%,90.897%_79.325%,92.497%_76.932%,92.497%_76.932%,93.951%_74.434%,95.248%_71.863%,96.384%_69.227%,97.359%_66.533%,98.169%_63.788%,98.813%_61.001%,99.29%_58.178%,99.596%_55.327%,99.73%_52.456%,99.691%_49.571%,97.308%_3.688%_)] bg-no-repeat bg-cover flex items-center justify-center"
          >
            <img
              class="w-auto h-auto max-w-5 max-h-5"
              src="./assets/images/obj-img-2.svg"
              alt="icon"
            />
          </div>
          <div
            class="obj-txt-div flex gap-4 flex-col justify-center items-center p-8"
          >
            <h2
              class="obj-title antialiased font-['Kumbh_Sans'] text-[1.375rem] font-semibold leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              Direction
            </h2>
            <p
              class="obj-txt font-['Kumbh_Sans'] antialiased text-sm sm:text-base font-light leading-normal text-center text-[rgba(0,0,0,0.5)]"
            >
              Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis.
            </p>
          </div>
        </div>

        <div
          class="objective obj-three m-auto flex-[1_1_300px] max-w-[300px] flex gap-4 flex-col bg-[rgba(230,232,247,1)] rounded-[10.63px]"
        >
          <div
            class="obj-img-div ml-auto mt-4 mr-4 w-[40px] sm:w-[60px] h-[40px] sm:h-[60px] bg-[rgba(45,53,119,1)] [clip-path:polygon(_97.308%_3.688%,97.308%_3.688%,97.28%_3.392%,97.23%_3.1%,97.158%_2.814%,97.064%_2.535%,96.949%_2.265%,96.814%_2.003%,96.659%_1.753%,96.484%_1.514%,96.291%_1.289%,96.079%_1.077%,96.079%_1.077%,95.852%_0.883%,95.612%_0.707%,95.36%_0.551%,95.097%_0.415%,94.825%_0.299%,94.545%_0.204%,94.258%_0.13%,93.965%_0.079%,93.668%_0.049%,93.368%_0.042%,47.092%_0.848%,47.054%_0.844%,47.054%_0.844%,44.149%_1.004%,41.27%_1.335%,38.423%_1.835%,35.617%_2.501%,32.857%_3.331%,30.152%_4.321%,27.51%_5.471%,24.936%_6.777%,22.44%_8.238%,20.027%_9.849%,20.027%_9.849%,17.731%_11.597%,15.554%_13.474%,13.503%_15.472%,11.581%_17.587%,9.793%_19.811%,8.144%_22.139%,6.639%_24.563%,5.282%_27.078%,4.079%_29.677%,3.034%_32.354%,3.034%_32.354%,2.146%_35.117%,1.427%_37.916%,0.877%_40.746%,0.496%_43.598%,0.286%_46.465%,0.245%_49.339%,0.376%_52.213%,0.677%_55.08%,1.149%_57.931%,1.793%_60.759%,1.793%_60.759%,2.609%_63.578%,3.583%_66.337%,4.711%_69.03%,5.989%_71.651%,7.415%_74.194%,8.984%_76.652%,10.693%_79.02%,12.537%_81.291%,14.514%_83.459%,16.619%_85.519%,16.619%_85.519%,18.836%_87.46%,21.154%_89.266%,23.566%_90.934%,26.066%_92.461%,28.647%_93.844%,31.303%_95.079%,34.027%_96.163%,36.814%_97.094%,39.657%_97.867%,42.549%_98.479%,42.549%_98.479%,45.438%_98.921%,48.338%_99.192%,51.241%_99.293%,54.141%_99.224%,57.028%_98.986%,59.897%_98.58%,62.74%_98.008%,65.548%_97.27%,68.314%_96.366%,71.031%_95.298%,71.031%_95.298%,73.652%_94.079%,76.184%_92.709%,78.62%_91.193%,80.955%_89.537%,83.182%_87.745%,85.296%_85.823%,87.29%_83.775%,89.159%_81.607%,90.897%_79.325%,92.497%_76.932%,92.497%_76.932%,93.951%_74.434%,95.248%_71.863%,96.384%_69.227%,97.359%_66.533%,98.169%_63.788%,98.813%_61.001%,99.29%_58.178%,99.596%_55.327%,99.73%_52.456%,99.691%_49.571%,97.308%_3.688%_)] bg-no-repeat bg-cover flex items-center justify-center"
          >
            <img
              class="w-auto h-auto max-w-5 max-h-5"
              src="./assets/images/obj-img-3.svg"
              alt="icon"
            />
          </div>
          <div
            class="obj-txt-div flex gap-4 flex-col justify-center items-center p-8"
          >
            <h2
              class="obj-title antialiased font-['Kumbh_Sans'] text-[1.375rem] font-semibold leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              Priorities
            </h2>
            <p
              class="obj-txt font-['Kumbh_Sans'] antialiased text-sm sm:text-base font-light leading-normal text-center text-[rgba(0,0,0,0.5)]"
            >
              Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis.
            </p>
          </div>
        </div>
      </div>
    </section>`,
    image: "./assets/sections-screenshots/objectives.png",
  },
  
  {
    title: "about-events",
    html: `    <section id="more-about-events" class="pt-[6.25rem]">
      <div
        class="more-about-events container mx-auto px-[5%] py-0 flex gap-6 flex-wrap items-center justify-between"
      >
        <div
          class="more-about-events-img-div m-auto bg-[url('./assets/images/hero-image-div-bg.jpg')] rounded-[10px] bg-no-repeat bg-cover"
        >
          <div
            class="more-about-events-img-wrapper w-[100%] h-[100%] max-w-[428px] max-h-[428px] rounded-[10px] flex justify-center -translate-x-[3%] -translate-y-[3%]"
          >
            <img
              class="w-auto h-auto max-w-[100%] max-h-[100%] rounded-[10px]"
              src="./assets/images/more-about-events-pcs.jpg"
              alt="event photo"
            />
          </div>
        </div>
        <div
          class="more-about-events-txt-div m-auto flex gap-5 flex-col w-[100%] max-w-[561px]"
        >
          <div class="maet-top flex gap-2 flex-col items-center sm:items-start">
            <h2
              class="font-['Kumbh_Sans'] mx-auto antialiased text-lg sm:xl md:text-2xl lg:text-3xl font-normal lg:leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              Know More About Our <span class="font-extrabold">Events</span>
            </h2>
            <p
              class="font-['Kumbh_Sans'] hyphens-auto antialiased text-justify sm:text-left text-sm md:text-base font-light leading-normal text-[rgba(0,0,0,1)]"
            >
              Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
          </div>
          <div
            class="maet-bottom flex gap-6 items-center justify-center flex-wrap-reverse"
          >
            <a
              class="maet-register-now flex items-center justify-center w-[100%] max-w-[150.53px] h-[100%] max-h-[43.7px] p-2 rounded-[20px] bg-[rgba(35,70,255,1)] text-[rgba(255,255,255,1)] font-['Kumbh_Sans'] antialiased text-xs font-semibold leading-normal text-center whitespace-nowrap"
              href="./index.html#never-miss"
              >Register Now</a
            >
            <div
              class="maet-bottom-customers flex gap-0 items-center justify-center"
            >
              <span
                class="satisfied-customers-images flex gap-0 items-center justify-center w-[100%] max-w-[100px] max-h-[30px]"
              >
                <img
                  class="[box-shadow:0px_1.08px_2.44px_0px_rgba(0,0,0,0.25)] bg-[rgba(217,217,217,1)] w-[30px] h-[30px] rounded-[50%]"
                  src="./assets/images/sc-1.jpg"
                  alt="satisfied-customer-photo"
                />
                <img
                  class="[box-shadow:0px_1.08px_2.44px_0px_rgba(0,0,0,0.25)] bg-[rgba(217,217,217,1)] w-[30px] h-[30px] rounded-[50%] -translate-x-1/2"
                  src="./assets/images/sc-2.jpg"
                  alt="satisfied-customer-photo"
                />
                <img
                  class="[box-shadow:0px_1.08px_2.44px_0px_rgba(0,0,0,0.25)] bg-[rgba(217,217,217,1)] w-[30px] h-[30px] rounded-[50%] -translate-x-full"
                  src="./assets/images/sc-3.jpg"
                  alt="satisfied-customer-photo"
                />
                <img
                  class="[box-shadow:0px_1.08px_2.44px_0px_rgba(0,0,0,0.25)] bg-[rgba(217,217,217,1)] w-[30px] h-[30px] rounded-[50%] -translate-x-[125%]"
                  src="./assets/images/sc-4.jpg"
                  alt="satisfied-customer-photo"
                />
              </span>
              <p
                class="maet-bottom-customers-txt font-['Kumbh_Sans'] antialiased text-[0.625rem] font-medium leading-normal text-left text-[rgba(0,0,0,1)] -translate-x-1/2"
              >
                Satisfied<br />Customers
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>`,
    image: "./assets/sections-screenshots/about-events.png",
  },
  
  {
    title: "testimonials",
    html: `<section id="testimonials" class="flex items-center justify-center flex-col bg-[rgba(230,232,247,1)] px-0 py-12 mt-24">
      <div
        class="testimonials container  mx-auto my-0 flex items-center flex-col gap-8 overflow-x-hidden"
      >
        <div class="testimonials-track px-[5%] flex items-center justify-around w-[100%] gap-6">
          <div class="testimonial mx-auto my-0 flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-full [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-1.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Mitchel</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsum dolor sit amet, consec elit. Nunc vulputate libet
              interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
              litora torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">July 20, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-2.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Joy</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Consectetur adipiscing elit. Nunc vulputate libero et velit
              interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
              litora torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">July 25, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-3.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Amy</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsum doluujjdj sit amet, consectetur adipiscing elit. Nunc
              vulputate libero tis. Class aptent taciti sociosqu ad litora
              torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">20 Aug, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-4.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Jackson</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsum vmmvj dolorg elit. Nunc vulputate libero ejjdj et
              velit interdum, ac aliquet odio mattis. Class aptent taciu ad
              litora torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">20 Nov, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-8.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Audrey</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsumng elit. Nunc vulputate libero et velit interdum, ac
              aliquet odio mattis. Class aptent taciti sociosqu ad litora
              torquent per conubia nostra, per inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">20 July 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-5.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Wilshere</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsum dolor sitkkgkfm fjfm dunsn elit. Nunc vulputate libero
              et velit interdum, ac aliquet odio mattis. Class aptent taciti
              sociosqu ad litora torquent per conubia nostra, per inceptos
              himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">20 Sept, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-9.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Vincent</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad lkfjjf iokmdjdn ynshsr, per inceptos
              himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">12 Oct, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-6.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Mickie</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem dolor sit amet, consectetur adipiscing elit. Nunc vulputate
              libero et velit interdum, ac aliquet odio mattis. Class aptent
              tacitijfkkcn ooofhhf ysts a nostra, per inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">08 Nov, 2024</p>
          </div>
          <div class="testimonial mx-[auto] my-[0] flex flex-col gap-4 items-center w-[100%] px-8 py-4 rounded-[21.58px] animate-[slider-anim_5s_ease-in] bg-[rgba(255,255,255,1)] min-w-[210px] max-w-[350px]">
            <div class="reviewer-profile flex gap-4 items-center w-[100%] pb-4">
              <div class="reviewer-dp-container w-[100%] h-[100%] max-w-[30px] max-h-[30px] sm:max-w-[55px] sm:max-h-[55px] rounded-[50%] [aspect-ratio:1/1] overflow-hidden flex justify-center">
                <img src="./assets/images/dp-10.jpg" class="reviewer-dp w-auto h-auto max-w-[100%] max-h-[100%]" />
              </div>
              <div class="reviewer-name-social antialiased flex flex-wrap gap-4 items-center w-[100%] justify-between">
                <p class="reviewer-name font-['Kumbh_Sans'] text-sm md:text-lg font-normal leading-normal text-left text-[rgba(146,143,143,1)]">Steve</p>
                <a href="./error404.html"
                  ><img src="./assets/images/x-icon.svg" class="twitter-icon w-5 h-4"
                /></a>
              </div>
            </div>
            <p class="review-txt antialiased hyphens-auto  font-['Kumbh_Sans'] text-xs md:text-base font-normal leading-normal text-justify text-[rgba(116,115,115,0.5)] pb-4">
              Horem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
            <hr class="bg-[rgba(56,54,54,0.2)] border border-solid border-[rgba(56,54,54,0.2)] w-full h-px" />
            <p class="testimonial-id-timestamp font-['Proxima_Nova'] text-[0.8rem] font-semibold leading-normal text-left text-[rgba(146,143,143,1)]">19 Dec, 2024</p>
          </div>
        </div>
      </div>

      <div class="testimonials-indicators-div flex gap-4 items-center justify-center max-w-[100px] m-auto pt-[10px]">
        <div class="t-indicators flex items-center mx-[auto] my-0 gap-2" id="t-indicators"></div>
      </div>
    </section>`,
    image: "./assets/sections-screenshots/testimonials.png",
  },
  
  {
    title: "speakers",
    html: `<section id="speakers" class="pt-[70px] pb-[50px]">
      <div
        class="speakers container mx-auto px-[5%] py-[0] flex flex-col gap-6 items-center w-[100%]"
      >
        <h2
          class="font-['Kumbh_Sans'] antialiased text-xl sm:text-2xl font-bold leading-normal text-left text-[rgba(0,0,0,1)]"
        >
          Meet Speakers
        </h2>

        <div
          class="speakers-container flex flex-wrap gap-6 items-center justify-between w-[100%]"
        >
          <div
            class="speaker m-auto flex-[1_1_200px] flex flex-col gap-2 items-center justify-between"
          >
            <span
              class="bg-[rgba(114,124,199,1)] [clip-path:polygon(51.766%_0.061%,51.766%_0.061%,55.907%_0.043%,60.003%_0.435%,64.033%_1.216%,67.972%_2.363%,71.797%_3.855%,75.486%_5.67%,79.014%_7.788%,82.36%_10.186%,85.498%_12.843%,88.407%_15.737%,88.407%_15.737%,90.852%_18.713%,92.888%_21.882%,94.556%_25.221%,95.898%_28.707%,96.952%_32.316%,97.76%_36.023%,98.362%_39.806%,98.798%_43.64%,99.108%_47.503%,99.333%_51.369%,99.333%_51.369%,99.571%_55.56%,99.811%_59.812%,99.973%_64.079%,99.977%_68.319%,99.743%_72.486%,99.192%_76.537%,98.243%_80.428%,96.817%_84.116%,94.834%_87.555%,92.213%_90.702%,92.213%_90.702%,89.044%_93.421%,85.549%_95.594%,81.776%_97.268%,77.776%_98.496%,73.599%_99.326%,69.292%_99.808%,64.906%_99.993%,60.49%_99.931%,56.094%_99.671%,51.766%_99.264%,51.766%_99.264%,48.055%_98.7%,44.459%_97.841%,40.974%_96.708%,37.598%_95.321%,34.328%_93.699%,31.159%_91.865%,28.09%_89.837%,25.116%_87.637%,22.235%_85.285%,19.443%_82.802%,19.443%_82.802%,16.6%_80.136%,13.792%_77.389%,11.082%_74.551%,8.531%_71.613%,6.199%_68.566%,4.15%_65.401%,2.444%_62.108%,1.143%_58.678%,0.308%_55.101%,0%_51.369%,0%_51.369%,0.268%_47.625%,1.072%_44.038%,2.349%_40.596%,4.033%_37.287%,6.06%_34.1%,8.364%_31.023%,10.882%_28.043%,13.548%_25.148%,16.298%_22.328%,19.066%_19.569%,19.066%_19.569%,21.885%_16.8%,24.768%_14.067%,27.726%_11.424%,30.776%_8.927%,33.93%_6.629%,37.203%_4.587%,40.609%_2.854%,44.163%_1.485%,47.877%_0.536%,51.766%_0.061%)] w-auto h-auto max-w-[200px] max-h-[200px] flex items-center justify-center"
            >
              <img
                class="w-auto h-auto max-w-[100%] max-h-[100%]"
                src="./assets/images/speaker-1.png"
                alt="a photo of one of the speakers"
              />
            </span>
            <h3
              class="font-['Kumbh_Sans'] antialiased text-lg md:text-[1.25rem] font-medium leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              Grace Smith
            </h3>
          </div>
          <div
            class="speaker m-auto flex-[1_1_200px] flex flex-col gap-2 items-center justify-between"
          >
            <span
              class="bg-[rgba(62,100,45,1)] [clip-path:polygon(90.243%_12.463%,90.243%_12.463%,92.724%_15.5%,94.833%_18.764%,96.574%_22.226%,97.952%_25.854%,98.97%_29.618%,99.632%_33.487%,99.945%_37.43%,99.911%_41.417%,99.535%_45.415%,98.821%_49.396%,98.821%_49.396%,97.762%_53.086%,96.296%_56.599%,94.467%_59.95%,92.32%_63.152%,89.898%_66.222%,87.245%_69.172%,84.406%_72.019%,81.424%_74.777%,78.344%_77.46%,75.21%_80.082%,75.21%_80.082%,71.808%_82.921%,68.358%_85.8%,64.847%_88.631%,61.266%_91.328%,57.604%_93.804%,53.85%_95.973%,49.996%_97.748%,46.029%_99.041%,41.94%_99.767%,37.718%_99.837%,37.718%_99.837%,33.531%_99.233%,29.613%_98.041%,25.95%_96.328%,22.529%_94.164%,19.339%_91.616%,16.365%_88.753%,13.595%_85.642%,11.017%_82.352%,8.618%_78.951%,6.384%_75.507%,6.384%_75.507%,4.649%_72.417%,3.232%_69.224%,2.114%_65.939%,1.276%_62.573%,0.698%_59.135%,0.361%_55.637%,0.246%_52.089%,0.334%_48.502%,0.606%_44.887%,1.042%_41.253%,1.042%_41.253%,1.602%_37.466%,2.251%_33.654%,3.035%_29.855%,3.998%_26.11%,5.185%_22.458%,6.64%_18.938%,8.407%_15.59%,10.531%_12.452%,13.057%_9.565%,16.029%_6.967%,16.029%_6.967%,19.353%_4.784%,22.865%_3.096%,26.535%_1.849%,30.335%_0.986%,34.237%_0.452%,38.211%_0.193%,42.231%_0.152%,46.266%_0.275%,50.288%_0.507%,54.269%_0.791%,54.269%_0.791%,58.289%_1.107%,62.317%_1.491%,66.314%_1.99%,70.242%_2.647%,74.063%_3.509%,77.74%_4.62%,81.234%_6.026%,84.508%_7.772%,87.524%_9.902%,90.243%_12.463%)] w-auto h-auto max-w-[200px] max-h-[200px] flex items-center justify-center"
            >
              <img
                class="w-auto h-auto max-w-[100%] max-h-[100%]"
                src="./assets/images/speaker-2.png"
                alt="a photo of one of the speakers"
              />
            </span>
            <h3
              class="font-['Kumbh_Sans'] antialiased text-lg md:text-[1.25rem] font-medium leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              Jackson King
            </h3>
          </div>
          <div
            class="speaker m-auto flex-[1_1_200px] flex flex-col gap-2 items-center justify-between"
          >
            <span
              class="bg-[rgba(45,53,118,1)] [clip-path:polygon(99.641%_63.019%,99.641%_63.019%,98.906%_67.076%,97.786%_70.998%,96.304%_74.766%,94.486%_78.362%,92.357%_81.77%,89.941%_84.97%,87.264%_87.945%,84.35%_90.678%,81.225%_93.15%,77.913%_95.343%,77.913%_95.343%,74.607%_97.063%,71.188%_98.34%,67.673%_99.218%,64.076%_99.743%,60.414%_99.959%,56.7%_99.912%,52.952%_99.646%,49.184%_99.205%,45.412%_98.636%,41.652%_97.982%,41.652%_97.982%,37.576%_97.267%,33.443%_96.541%,29.308%_95.734%,25.229%_94.78%,21.262%_93.609%,17.465%_92.153%,13.893%_90.345%,10.605%_88.115%,7.656%_85.395%,5.104%_82.118%,5.104%_82.118%,3.062%_78.401%,1.607%_74.488%,0.68%_70.417%,0.225%_66.224%,0.184%_61.947%,0.501%_57.622%,1.119%_53.287%,1.98%_48.978%,3.027%_44.733%,4.204%_40.589%,4.204%_40.589%,5.419%_37.084%,6.898%_33.757%,8.62%_30.602%,10.567%_27.611%,12.72%_24.776%,15.06%_22.09%,17.567%_19.543%,20.223%_17.13%,23.008%_14.841%,25.904%_12.67%,25.904%_12.67%,28.984%_10.489%,32.137%_8.362%,35.358%_6.35%,38.647%_4.517%,42.001%_2.924%,45.418%_1.633%,48.895%_0.708%,52.431%_0.209%,56.024%_0.201%,59.67%_0.744%,59.67%_0.744%,63.223%_1.852%,66.528%_3.451%,69.608%_5.479%,72.485%_7.875%,75.184%_10.58%,77.727%_13.532%,80.137%_16.67%,82.438%_19.935%,84.652%_23.264%,86.804%_26.597%,86.804%_26.597%,88.956%_29.983%,91.063%_33.423%,93.069%_36.917%,94.918%_40.467%,96.556%_44.074%,97.928%_47.74%,98.977%_51.466%,99.649%_55.254%,99.889%_59.104%,99.641%_63.019%)] w-auto h-auto max-w-[200px] max-h-[200px] flex items-center justify-center"
            >
              <img
                class="w-auto h-auto max-w-[100%] max-h-[100%]"
                src="./assets/images/speaker-3.png"
                alt="a photo of one of the speakers"
              />
            </span>
            <h3
              class="font-['Kumbh_Sans'] antialiased text-lg md:text-[1.25rem] font-medium leading-normal text-center text-[rgba(0,0,0,1)]"
            >
              King Richard
            </h3>
          </div>
        </div>
      </div>
    </section>`,
    image: "./assets/sections-screenshots/speakers.png",
  },
  
  {
    title: "registration",
    html: `<section
      id="registration"
      class="relative pt-[70px] pb-10 bg-[rgba(45,53,118,0.8)] before:content-[''] before:bg-[url('./assets/images/registration-section-bg.jpg')] before:bg-cover before:bg-center before:bg-no-repeat before:absolute before:top-[0] before:left-[0] before:w-[100%] before:h-[100%] before:opacity-100 before:-z-10"
    >
      <div
        class="registration container mx-auto px-[5%] py-[0] flex flex-col items-center gap-4 antialiased"
      >
        <div
          class="perf-stats flex gap-4 flex-wrap items-center justify-between max-w-[1240px] px-[3%] sm:px-[7.4rem] py-4"
        >
          <div
            class="years-of-experience flex gap-[0.1rem] flex-col m-auto items-center sm:items-start"
          >
            <p
              class="div-top font-['Kumbh_Sans'] antialiased text-2xl sm:text-[2.1875rem] font-medium leading-normal text-left text-[rgba(255,255,255,1)]"
            >
              15
            </p>
            <p
              class="div-bottom font-[Inter] text-[0.87rem] font-normal leading-normal text-left text-[rgba(255,255,255,1)] antialiased"
            >
              Years of experience
            </p>
          </div>
          <div
            class="social-followers flex gap-[0.1rem] flex-col m-auto items-center sm:items-start"
          >
            <p
              class="div-top font-['Kumbh_Sans'] antialiased text-2xl sm:text-[2.1875rem] font-medium leading-normal text-left text-[rgba(255,255,255,1)]"
            >
              36k
            </p>
            <p
              class="div-bottom font-[Inter] text-[0.87rem] font-normal leading-normal text-left text-[rgba(255,255,255,1)] antialiased"
            >
              Social followers
            </p>
          </div>
          <div
            class="projects-completed flex gap-[0.1rem] flex-col m-auto items-center sm:items-start"
          >
            <p
              class="div-top font-['Kumbh_Sans'] antialiased text-2xl sm:text-[2.1875rem] font-medium leading-normal text-left text-[rgba(255,255,255,1)]"
            >
              6428
            </p>
            <p
              class="div-bottom font-[Inter] text-[0.87rem] font-normal leading-normal text-left text-[rgba(255,255,255,1)] antialiased"
            >
              Projects completed
            </p>
          </div>
          <div
            class="social-profiles flex gap-[0.1rem] flex-col m-auto items-center sm:items-start"
          >
            <p
              class="div-top font-['Kumbh_Sans'] antialiased text-2xl sm:text-[2.1875rem] font-medium leading-normal text-left text-[rgba(255,255,255,1)]"
            >
              92k
            </p>
            <p
              class="div-bottom font-[Inter] text-[0.87rem] font-normal leading-normal text-left text-[rgba(255,255,255,1)]"
            >
              Social profiles
            </p>
          </div>
        </div>
        <div
          class="never-miss flex flex-col gap-4 items-center max-w-[1240px] px-[3%] sm:px-[7.4rem] py-4"
          id="never-miss"
        >
          <h2
            class="font-['Kumbh_Sans'] antialiased text-xl sm:text-3xl font-bold leading-normal text-center text-[rgba(255,255,255,1)]"
          >
            Never Miss A Session
          </h2>
          <p
            class="font-['Kumbh_Sans'] antialiased text-justify hyphens-auto sm:text-center text-sm md:text-base font-light leading-normal text-[rgba(255,255,255,1)]"
          >
            Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos.
          </p>
        </div>

        <div
          class="contact-form flex px-[6%] py-[4%] justify-center gap-6 flex-col items-start font-['Kumbh_Sans'] bg-[rgba(0,0,0,1)] rounded-[10px]"
          id="contact-form"
        >
          <div>
            <h3>Register Now</h3>
          </div>
          <form class="form-container grid grid-cols-[1fr_1fr] gap-4 w-[100%]">
            <div
              class="lname bg-[rgba(242,242,242,1)] row-start-1 row-end-2 col-start-1 col-end-2"
            >
              <!-- <label for="lname" class="hidden">Last Name:</label> -->
              <input
                class="cu font-['Kumbh_Sans'] text-sm antialiased font-bold text-left w-[100%] px-[14px] py-3 text-[rgba(0,0,0,1)] bg-[rgba(255,255,255,1)] border border-solid border-[rgba(255,255,255,1)] outline-[none]"
                type="text"
                id="lname"
                name="lastName"
                placeholder="Last Name"
                required
              />
            </div>
            <div
              class="fname bg-[rgba(242,242,242,1)] row-start-1 row-end-2 col-start-2 col-end-3"
            >
              <!-- <label for="fname" class="hidden">First Name:</label> -->
              <input
                class="cu font-['Kumbh_Sans'] text-sm antialiased font-bold text-left w-[100%] px-[14px] py-3 text-[rgba(0,0,0,1)] bg-[rgba(255,255,255,1)] border border-solid border-[rgba(255,255,255,1)] outline-[none]"
                type="text"
                id="fname"
                name="firstName"
                placeholder="First Name"
                required
              />
            </div>
            <div
              class="email bg-[rgba(242,242,242,1)] relative row-start-2 row-end-3 col-start-1 col-end-3"
            >
              <!-- <label for="email" class="hidden">Email:</label> -->
              <input
                class="cu font-['Kumbh_Sans'] text-sm antialiased font-bold text-left w-[100%] px-[14px] py-3 text-[rgba(0,0,0,1)] bg-[rgba(255,255,255,1)] border border-solid border-[rgba(255,255,255,1)] outline-[none]"
                type="email"
                id="contact-us-email"
                name="email"
                placeholder="Email"
                required
              />
              <span
                class="error-message text-red-500 hidden absolute -bottom-[18px] left-[0] font-['Kumbh_Sans'] antialiased text-justify sm:text-left text-sm md:text-base font-normal leading-normal hyphens-auto"
                id="contact-us-email-error-message"
                >Please enter a valid email address.</span
              >
            </div>
            <div
              class="phone bg-[rgba(242,242,242,1)] row-start-3 row-end-4 col-[span_2]"
            >
              <!-- <label for="phone" class="hidden">Phone Number:</label> -->
              <input
                class="cu font-['Kumbh_Sans'] text-sm antialiased font-bold text-left w-[100%] px-[14px] py-3 text-[rgba(0,0,0,1)] bg-[rgba(255,255,255,1)] border border-solid border-[rgba(255,255,255,1)] outline-[none]"
                type="tel"
                id="phone"
                name="phone"
                placeholder="Phone Number"
                required
              />
            </div>
            <div
              class="message bg-[rgba(242,242,242,1)] row-start-4 row-end-5 col-[span_2]"
            >
              <!-- <label for="message" class="hidden">Message:</label> -->
              <textarea
                class="cutxt font-['Kumbh_Sans'] text-sm antialiased font-bold text-left w-[100%] px-[14px] py-3 text-[rgba(0,0,0,1)] bg-[rgba(255,255,255,1)] border border-solid border-[rgba(255,255,255,1)] outline-[none]"
                id="message"
                name="message"
                placeholder="Message"
                rows="3"
                required
              ></textarea>
            </div>
            <button
              class="row-start-5 row-end-6 col-[span_2] px-[10px] py-3 text-[rgba(255,255,255,1)] bg-[rgba(35,70,255,1)] border border-olid order-[rgba(35,70,255,1)] rounded-[5px] font-['Kumbh_Sans'] font-medium hyphens-auto antialiased text-center text-sm md:text-base"
              onclick="emailValidation('contact-us-email', 'contact-us-email-error-message')"
              type="submit"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>`,
    image: "./assets/sections-screenshots/registration.png",
  },
  
  {
    title: "error404",
    html: `<section
      id="error404"
      class="h-screen container mx-auto flex flex-col items-center justify-center"
    >
      <div
        class="error404 px-[0] py-[70px] flex flex-col items-center justify-center h-full max-w-[540px] max-h-[540px]"
      >
        <img
          class="w-auto h-auto max-w-full max-h-full"
          src="./assets/images/error404-photo.png"
          alt="error404-photo"
        />
        <a
          class="flex items-center justify-center p-[10px] no-underline text-[rgba(51,_51,_51,_1)] font-['Kumbh_Sans'] text-[1rem] font-normal leading-[var(--line-height)] text-center whitespace-nowrap"
          href="./index.html"
          ><img
            class="w-[18.41px] h-[14.71px]"
            src="./assets/images/back-vector.png"
            alt="back-to-home-sign"
          />Return to home</a
        >
      </div>
    </section>`,
    image: "./assets/sections-screenshots/error404.png",
  }
];
