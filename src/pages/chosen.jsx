import React, { useEffect,useRef,useState } from "react";
import AOS from "aos";

import "aos/dist/aos.css";
import "../css/chosen.css";
import "../css/chosenresp.css";
import dogBal from "../media/ChosenImg/IMG_2720.PNG";
import dogJav from "../media/ChosenImg/IMG_2717.PNG";
import dogSkate from "../media/ChosenImg/IMG_2719.PNG";
import dogFoot from "../media/ChosenImg/IMG_2722.PNG";
import cicrle1 from "../media/penCircle-Photoroom.png";
import cicrle2 from "../media/yellowsACO.png";
import coinbase from "../media/coinbase.png";
import fantom from "../media/fantom.png";
import uniswap from "../media/uniswap-Photoroom.png";
import heroBack from "../media/ChosenImg/heroBack.png";
import arrow from "../media/arrow-Photoroom.png";
import star from "../media/star2.png";
import fav from "../media/fav.png";
import nft1 from "../media/ChosenNFT/IMG_2709.PNG";
import nft2 from "../media/ChosenNFT/IMG_2710.PNG";
import nft3 from "../media/ChosenNFT/IMG_2711.PNG";
import nft4 from "../media/ChosenNFT/IMG_2712.PNG";
import nft5 from "../media/ChosenNFT/IMG_2713.PNG";
import opensea from "../media/opensea.svg";
import spaceship from "../media/spaceship.png";
import coin from "../media/coin.png";
import reddit from "../media/reddit.png";
import telegram from "../media/telegram.png";
import twitter from "../media/x.png";
import discord from "../media/discord.png";
import starIon from "../media/star.png";
import laLogo from "../media/laLogo.png";
import chosenLogo from "../media/chosenLogoNew.png";
import TypewriterComponent from "typewriter-effect";
import { motion,useInView } from "motion/react";

function Chosen() {
  const dreamerRef = useRef(null);
  const clinks = useRef(null);
  const isInView = useInView(dreamerRef, { margin: "-50% 0px -50% 0px", once: true });
  const isLinksInView = useInView(clinks, { margin: "-50% 0px -50% 0px", once: true })  

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
  checkScreenSize();
  window.addEventListener("resize", checkScreenSize);
  return () => window.removeEventListener("resize", checkScreenSize);
}, []);


  useEffect(() => {
    const cardsSection = document.querySelector(".cards");
    const cards = document.querySelectorAll(".card");
    


    const handleScroll = () => {
      if (!cardsSection) return;

      const rect = cardsSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;
      const scrollProgress =
        1 - Math.max(0, Math.min(1, rect.top / windowHeight));

      // Responsive scaling factor (acts like clamp)
      const scale = (base, mobileFactor = 0.18, desktopFactor = 1) => {
        const factor = windowWidth < 768 ? mobileFactor : desktopFactor;
        return base * factor * scrollProgress;
      };

      cards.forEach((card, index) => {
        let translateX = 0;
        let translateY = 0;
        let rotate = 0;

        switch (index) {
          case 0:
            translateX = scale(-350);
            translateY = scale(35);
            rotate = scale(-75);
            break;
          case 1:
            translateX = scale(-170);
            translateY = scale(-80);
            rotate = scale(-25);
            break;
          case 2:
            translateX = scale(200);
            translateY = scale(-80);
            rotate = scale(30);
            break;
          case 3:
            translateX = scale(350);
            translateY = scale(35);
            rotate = scale(70);
            break;
          default:
            break;
        }

        card.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll(); // run once on load

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div>
       <div className="findUs">
          <p>Find Us ON :</p>
          <div className="findUsWrap">
            <motion.img
              src={uniswap}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />

            <motion.img
              src={coinbase}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />
            <motion.img
              src={fantom}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />
          </div>
        </div>
      <section className="Hero">
        <div className="nav">
          <div className="navLinks">
            <div className="navLink">
              <p>Community</p>
            </div>
            <div className="navLink">
              <p>Our Origin</p>
            </div>
            <div className="navLink">
              <p>Collection</p>
            </div>
          </div>
        </div>

        <div className="actHero">
          <div className="actBackWords">
            <div className="actBackWordsWrap" data-aos="fade-in">
              <p>#CHOSEN</p>
             <h1>BUILT ON</h1>
             <h2>BASECHAIN</h2>
            </div>
          </div>
          <div className="actHeroImgData">
            <div className="actHeroImg">
              <motion.img
                initial={{ scale: 0.2 }}
                animate={{ scale: 1 }}
                width={"10px"}
                src={dogBal}
                alt=""
              />
            </div>
            <div className="actHeroCont">
              <img   
             width={"10px"} src={cicrle1} alt="" />
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Molestiae ipsam nemo ducimus modi assumenda dolore, doloribus
                qui ut et inventore.
              </p>
            </div>
          </div>
        </div>

     
      </section>
         {/* <div className="findUs">
          <p>Find Us ON :</p>
          <div className="findUsWrap">
            <motion.img
              src={uniswap}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />

            <motion.img
              src={coinbase}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />
            <motion.img
              src={fantom}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />
          </div>
        </div> */}

      <section className="nfts">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <img key={i} className={`star${i}`} src={star} alt="" />
        ))}
        <img className="arrowNft" width={"10px"} src={arrow} alt="" />

        <div className="nftsPlc">
          <div className="nftsCard">
            <div className="cards">
              {[nft1, nft2, nft3, nft4].map((nft, idx) => (
                <div
                  className={`card ${["one", "two", "three", "four"][idx]}`}
                  key={idx}
                >
                  <div className="cardWrap">
                    <div className="cardImg">
                      <img src={nft} alt="" />
                    </div>
                    <div className="cardDesc">
                      <div className="cardDescWrapN">
                        <div className="cardActDesc">
                          <p>The NFT</p>
                          <p>Chosen on Base</p>
                        </div>
                        <div className="cardActDescImg">
                          <img src={fav} alt="" />
                        </div>
                      </div>
                      <button>Preview</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="nftsMore">
            <p>NFTS AVAILABLE ON</p>
            <div className="nftBtnAv">
              <motion.img
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.8 }}
                onHoverStart={() => console.log("hover started!")}
                width={"10px"}
                src={opensea}
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

  <section className="dreamers" ref={dreamerRef}>
  <div className="dreamersTittle">
    <h1>POWERFUL</h1>
    <h2 className="miniH1">
      {isInView && (
        <TypewriterComponent
          onInit={(typewriter) => {
            typewriter
              .typeString("Dreamers")
              .callFunction(() => {
                console.log("Typing complete!");
              })
              .start();
          }}
        />
      )}
    </h2>
  </div>
  <div className="dreamersTitDesc">
    {isInView && (
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur
        cumque, quod laborum libero, voluptatem obcaecati voluptatum repellat
        error recusandae iure fuga soluta excepturi est sit?
      </p>
    )}
  </div>

  <div className="dCards">
    {["spaceship", "coin", "starIon"].map((icon, index) => {
      const img = icon === "spaceship" ? spaceship : icon === "coin" ? coin : starIon;
const yVal = isMobile ? 0 : index % 2 === 0 ? -30 : 30;
      return (
        <motion.div
          key={index}
          className="dcard"
          initial={{ y: 0, opacity: 0 }}
          animate={isInView ? { y: yVal, opacity: 1 } : { y: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 12 }}
        >
          <div className="cardPlc">
            <div className="cardIcon">
              <img src={img} alt="" />
            </div>
            <h4>{["Our Origin", "Nfts on Coinbase", "Upcoming Events"][index]}</h4>
            <p>
              Lorem ipsum dolor sit amet f ioenf iioef ioweoifniov wo
              oivnowirogvw ogireiogiwrno g o goiegigioegnogoienrgoi
              consectetur adipisicing elit. Quidem pariatur, suscipit
              cupiditate a rerum voluptatem corrupti repellendus dolores
              tempora ea.
            </p>
            <motion.button
             whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.8 }}
                onHoverStart={() => console.log("hover started!")}
                >Dig This</motion.button>
          </div>
        </motion.div>
      );
    })}
  </div>
</section>

      <section className="donor">
        <div className="donorPlacer">
          <div className="sos8">
            <h1>2</h1>
            <h1>0</h1>
            <h1>2</h1>
            <h1>8</h1>
          </div>

          <div className="donorLeft">
            <img className="dnArow" src={arrow} alt="" />
            <div className="donderTop">
              <div className="laSaco">
                <img className="laSacoAct" src={cicrle1} alt="" />
                <img className="laSacoLogo" src={laLogo} alt="" />
              </div>
            </div>
            <div className="donorbtm" data-aos="fade-up">
              <h2>#LA28</h2>
              <h2>OLYMPICS</h2>
            </div>
          </div>
          <div className="donorRight">
            <div className="donorRighttOP">
              <h4>PROUD DONOR</h4>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Voluptates earum labore dolores beatae explicabo ducimus ex
                voluptatem hic atque accusamus.
              </p>
              <motion.button 
               whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            >LA28 OLYMPICS</motion.button>
            </div>
            <div className="donorRightbTM">
              <img src={dogJav} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="clinks" ref={clinks}>
        <div className="cLinksPlacer">
          <div className="clinkTitle">
            <div className="cLinkWrap">
              <h1>COMMUNITY</h1>
             {isLinksInView && (
  <h2>
    <TypewriterComponent
      onInit={(typewriter) => {
        typewriter
          .typeString("LINKS")
          .callFunction(() => {
            console.log("Typing complete!");
          })
          .start();
      }}
    />
  </h2>
)}

            </div>
            </div>
            <div className="cLinkImg">
              <img src={dogSkate} alt="" />
            </div>
            <div className="clinkContSocial">
              <img className="csi1" src={reddit} alt="" />
              <img className="csi2" src={telegram} alt="" />
              <img className="csi3" src={twitter} alt="" />
              <img className="csi4" src={discord} alt="" />
            </div>

            <div className="cLinkCont">
              <p>
                Lorem ipsum dolor sit, amet co fien f wingiwr giniw ionv wivniri
                vine ciwn e cwinfic winefciowioef cwinefinwf nnw nsectetur
                adipisicing elit. Magnam adipisci dolore accusamus placeat nam?
                Sit, delectus! Repellat suscipit nobis vitae.
              </p>
              <motion.button 
               whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            >JOIN US</motion.button>
            </div>
          </div>
      </section>
      <footer>
        <div className="footerPlacer" data-aos="fade-up">
          <img width={"10px"} className="dogFoot" src={dogFoot} alt="" />

          <div className="footCont">
            <div className="footLeft">
              <img src={chosenLogo} alt="" />
              <p>
                Lorem ipsum dolor sit Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Accusamuoniwnfi fiwif winfi wen fi wie f amet
                consectetur adipisicing elit. Fuga sit minima dolor voluptatum
                qui
              </p>
            </div>
            <div className="footerRight">
              <h4>Reach Us On</h4>
              <p>Twitter</p>
              <p>Discord</p>
              <p>Telegram</p>
              <p>Reddit</p>
            </div>
          </div>
          <div className="fontContCopy">
            <div className="kaline"></div>
            <p>Copyright 2025 &copy; Chosen on Base. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Chosen;
