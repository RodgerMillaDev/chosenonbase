import React, { useEffect,useRef,useState } from "react";
import AOS from "aos";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy} from "@fortawesome/free-solid-svg-icons";

import "aos/dist/aos.css";
import "../css/chosen.css";
import "../css/chosenresp.css";
import  vida1  from "../media/AnimeChosen/4342498647797013228.mp4";
import  vida2  from "../media/AnimeChosen/4865089977478007779.mp4";
import  vida3  from "../media/AnimeChosen/-4270294850321005366.mp4";
import dogBal from "../media/ChosenImg/IMG_2720.PNG";
import dogJav from "../media/ChosenImg/IMG_2717.PNG";
import dogSkate from "../media/ChosenImg/IMG_2719.PNG";
import dogFoot from "../media/ChosenImg/IMG_2722.PNG";
import cicrle1 from "../media/penCircle-Photoroom.png";
import cicrle2 from "../media/yellowsACO-Photoroom.png";
import coinbase from "../media/coinbase.png";
import baseImg from "../media/logo.svg";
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
import dog from "../media/ChosenImg/IMG_2722.PNG";
import dog2 from "../media/ChosenImg/44.png";
import dog3 from "../media/ChosenImg/63.png";
import dog4 from "../media/ChosenImg/64.png";
import dog5 from "../media/ChosenImg/88.png";
import dog6 from "../media/ChosenImg/160.png";
import dog7 from "../media/ChosenImg/167.png";
import dog8 from "../media/ChosenImg/244.png";
import dog9 from "../media/ChosenImg/281.png";
import dog10 from "../media/ChosenImg/283.png";
import dog11 from "../media/ChosenImg/293.png";
import opensea from "../media/opensea.svg";
import spaceship from "../media/spaceship.png";
import coin from "../media/coin.png";
import reddit from "../media/reddit.png";
import telegram from "../media/telegram.png";
import twitter from "../media/x.png";
import discord from "../media/discord.png";
import starIon from "../media/star.png";
import eagle from "../media/Screenshot 2025-08-08 143157.png";
import scan from "../media/Screenshot 2025-08-08 143633.png";
import laLogo from "../media/laLogo.png";
import chosenLogo from "../media/chosenLogoNew.png";
import TypewriterComponent from "typewriter-effect";
import { motion,useInView } from "motion/react";
import Swal from "sweetalert2";

function Chosen() {
  const videoRef =useRef(null)
  const dreamerRef = useRef(null);
  const clinks = useRef(null);
    const [fade, setFade] = useState(true);

  const isInView = useInView(dreamerRef, { margin: "-50% 0px -50% 0px", once: true });
  const isLinksInView = useInView(clinks, { margin: "-50% 0px -50% 0px", once: true }) 
    const videos = [vida1, vida2, vida3];
  const [currentIndex, setCurrentIndex] = useState(0);

  
  const handleEnded = () => {
    setFade(false); // fade out current
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % videos.length); // next video
      setFade(true); // fade in new
    }, 500); // matches CSS transition time
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay blocked:", err);
      });
    }
  }, [currentIndex]);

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

function toDiscord(){
  window.location.href="https://discord.com/invite/z8tH9wsD"
}
function toTwitter(){
  window.location.href="https://x.com/chosenoneonbase?s=21"
}

function toTelegram(){
  window.location.href="https://t.me/lebronsdogthechosenone"

}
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
  const copyCode = () =>{
    navigator.clipboard.writeText("0xdC5e6cdcDb36Baf175146394f66C60fa088c8EDb")
    .then(()=>{
      Swal.fire("Base code copied")
    }).catch(()=>{
            Swal.fire("Failed to copy:")

    })
  }

  return (
    <div>
     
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
              <p>#Chosen</p>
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
             width={"10px"} src={cicrle2} alt="" />

              <p>
              King of Basechain uniting the underdogs from around the world to onboard them to Basechain
              </p>
            </div>
          </div>
        </div>

     
      </section>
        <div className="findUs">
          <p>Find Us On :</p>
          <div className="findUsWrap">
            <motion.img
              src={eagle}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />

            <motion.img
              src={scan}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              onHoverStart={() => console.log("hover started!")}
            />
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
          <div className="codeWrap">
            <div className="codeImge">
              <img src={baseImg} alt="" />
            </div>
            <div className="codeText">
              <p>0xdC5e6cdcDb36Baf175146394f66C60fa088c8EDb</p>
            </div>
            <div className="codecopyIcon" onClick={copyCode}>
              <FontAwesomeIcon className="faIcon" icon={faCopy}/>

            </div>
          </div>
        </div>
      
      <section className="nfts">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <img key={i} className={`star${i}`} src={star} alt="" />
        ))}
        <img className="arrowNft" width={"10px"} src={arrow} alt="" />

        <div className="nftsPlc">
          <div className="nftsCard">
            <div className="cards">
              {[dog2, dog3, dog4, dog5].map((dog, idx) => (
                <div
                  className={`card ${["one", "two", "three", "four"][idx]}`}
                  key={idx}
                >
                  <div className="cardWrap">
                    <div className="cardImg">
                      <img src={dog} alt="" />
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
    <h1>JOIN THE</h1>
    <h2 className="miniH1">
      {isInView && (
        <TypewriterComponent
          onInit={(typewriter) => {
            typewriter
              .typeString("UNDERDAWGS")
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
       Step in and be part of the crew that’s flipping the script in the NFT world. Chosen is all about giving underdogs a space to shine, connect, and snag the rarest drops. If you’re ready to roll with a community that’s making moves, this is your spot. Unleash the ‘dawg’ in you!
      </p>
    )}
  </div>

<div className="dCards">
  <motion.div
    className="dcard"
    initial={{ y: 0, opacity: 0 }}
    animate={isInView ? { y: isMobile ? 0 : -30, opacity: 1 } : { y: 0, opacity: 0 }}
    transition={{ type: "spring", stiffness: 100, damping: 12 }}
  >
    <div className="cardPlc">
      <div className="cardIcon">
        <img src={spaceship} alt="" />
      </div>
      <h4>Our Origin</h4>
      <p>
      We are proud to present the origin story of Chosen. Play the video below to learn more.</p>
    </div>
  </motion.div>

  <motion.div
    className="dcard"
    initial={{ y: 0, opacity: 0 }}
    animate={isInView ? { y: isMobile ? 0 : 30, opacity: 1 } : { y: 0, opacity: 0 }}
    transition={{ type: "spring", stiffness: 100, damping: 12 }}
  >
    <div className="cardPlc">
      <div className="cardIcon">
        <img src={coin} alt="" />
      </div>
      <h4>Nfts on Coinbase</h4>
      <p>
     ChosenOnBase NFTs are live on Coinbase! Grab yours, trade ‘em, flex ‘em. Don’t sleep on it, bro, these are the ones everyone’s gonna be talking about.
      </p>
    </div>
  </motion.div>

  <motion.div
    className="dcard"
    initial={{ y: 0, opacity: 0 }}
    animate={isInView ? { y: isMobile ? 0 : -30, opacity: 1 } : { y: 0, opacity: 0 }}
    transition={{ type: "spring", stiffness: 100, damping: 12 }}
  >
    <div className="cardPlc">
      <div className="cardIcon">
        <img src={starIon} alt="" />
      </div>
      <h4>Upcoming Events</h4>
      <p>
      Big things coming with ChosenOnBase! Drops, hangouts, virtual stuff; you name it. Stay tuned so you don’t miss out.</p>
    </div>
  </motion.div>
</div>

  <div className="deVideo">
<iframe width="100%" height="100%" src="https://www.youtube.com/embed/zDAMls3e6zU?si=-pCHLa9dOpMrYKCO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>  </div>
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
              We are proud donors to: The Special Olympics Foundation, Autism Awareness, the ASPCA, and the Humane Society.</p>

            </div>
            <div className="donorRightbTM">
              <img src={dogJav} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section id="vidaNft">
        <div className="vidaPlc">
     <div className="vidaWrap">
      <video
        ref={videoRef}
        src={videos[currentIndex]}
        autoPlay
        muted
        onEnded={handleEnded}
      />
    </div>
          <div className="vidaCont">
            <div className="vidaContTop">
              <h3>JOIN THE</h3>
            </div>
            <div className="vidaContMid">
              <h2>CHOSEN FEW</h2>
            </div>
            <div className="vidaContNBtm">
              <p>The Chosen family is for the ones who step up, claim their spot, and roll with the crew that’s making moves. If you’re here, you’re already part of something rare. So own it.</p>
            </div>
          </div>

        </div>
      </section>
      <section id="rotateAnim">
        <div className="rotatePlc">
       <div className="rotateSlides" style={{ "--quantity": 10 }}>
  <div className="slideNft" style={{ "--position": 1 }}>
    <img src={dog2} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 2 }}>
    <img src={dog3} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 3 }}>
    <img src={dog4} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 4 }}>
    <img src={dog5} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 5 }}>
    <img src={dog6} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 6 }}>
    <img src={dog7} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 7 }}>
    <img src={dog8} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 8 }}>
    <img src={dog9} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 9 }}>
    <img src={dog10} alt="" />
  </div>
  <div className="slideNft" style={{ "--position": 10 }}>
    <img src={dog11} alt="" />

  </div>
</div>
<div className="model">
  <img src={dog} alt="" />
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
              <img onClick={toTelegram} className="csi2" src={telegram} alt="" />
              <img onClick={toTwitter} className="csi3" src={twitter} alt="" />
              <img onClick={toDiscord} className="csi4" src={discord} alt="" />
            </div>

            <div className="cLinkCont">
              <p>
               The Chosen family is where the action happens. Connect with us on Discord, Telegram, Reddit, X, and more to chat, trade, and hang out with the fam. Whether you’re showing off your NFTs, catching the latest drops, or just exploring, there’s a spot for you.

              </p>
              {/* <motion.button 
               whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            >JOIN US</motion.button> */}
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
               The Chosen family is where the action happens. Connect with us on Discord, Telegram, Reddit, X, and more to chat, trade, and hang out with the fam. Whether you’re showing off your NFTs, catching the latest drops, or just exploring, there’s a spot for you.
              </p>
            </div>
            <div className="footerRight">
              <h4>Reach Us On</h4>
              <p onClick={toTwitter}>Twitter</p>
              <p onClick={toDiscord}>Discord</p>
              <p onClick={toTelegram}>Telegram</p>
              <p>Reddit</p>
            </div>
          </div>
          <div className="fontContCopy">
            <div className="kaline"></div>
            <p>Copyright 2025 &copy; Chosen on Base. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Chosen;
