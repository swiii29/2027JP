
const $ = id => document.getElementById(id);

let currentScene = "pond";
let currentMessage = 0;
let dinnerServed = false;
let selectedFood = [];

// YOUR SIX EXACT MESSAGES
const messages = [
`Hellooooooo.....JAINIK PATELLLL THANK YOUR FOR VISITING MY JOURNEY...MYSELF OMSWI NAVADIA...YOUR most irritating asset of your life still I m not going anywhere else as I really enjoy being with you...anyways no more bakwas....lets gooooo`,

`CONGRATULATIONSSSSSS!!!!!.....for surving me since more than 1 year and more infinite years to go....I will never ever let you go anywhere without me beside you.......anywhere means kya bhi nai....even though it feels like escaping and leaving everything behind and just RUNNNNN with you....challlll ne come with meee......Will you SAIL on THE LIFE BOAT WITH ME?`,

`Ohhhh you reached aiyaaa sudhi....NICE NICE.....ok so payment to karvu padseeee free ma kai nai made aaa duniya ma...sadly to flight high just like our emotional moments and moody clicks....payment is to meet me tomorrow and without forgetting promise me to keep me like you are going to keep your handbag along with you and dont leave it anywhere....very carefullyyy....bov nani chu tara thi yaarrr....I know I m continuously hurting you but ek vaat kau....when you onboard there's no network available at a High range....like this only forget everything I want 2027 and all the years ahed to be bestest ever.....I promiseee I will make sure to not cause you any problem like the air hostess who asks you for what u need...pleaeee trust me like you trust the pilot...pleaseeee`,

`ohhhhhhh what a view.....but I know it feels too trembling....not stable straight right?....lets keep it simpleee to be stable as STABILITY IS VERY MUCH NEEDED IN OUR RELATIONSHIP ALSO....I want you and me to have a deep conversation that doesn't brings grudges or past mistakes...just this and its solution etc....finallyyy peace and happinesss.....bov vadhare nai ladvu yarrrrr.....done??`,

`BTW ama badhi j WARNINGS FIT NAI THAY....so baaki nu call per puchi leje....JAINIK can you do one last thing for me: PUT ALL THE GRUDGES AND DUKH-DARD-PEEDA THAT I GAVE YOU ON THE DINING TABLE...Clean your hands AS I dont want to ruin your clothes(I mean bond ahead with past traumas) pleaseee....I know tane jaldi che javani niche....jaiyeee cheeeee okay no utavad....always jaldi jaldi j karyu che teeee..niche jail ne BADHA PROMISES NA BHULI JATOOOO`,

`I will try my best to understand you 360 degreee evrysecond....please dont say I HATE YOU have thi.....I want to focus on how to better rather than just complicating things and su thase...I know ke vicharvu pade future nu but dont ruin current things yaarrr...fix karrrrrrrr jaldiiiiii.....I loveeee youuuuu JP`
];

// SCENE SWITCHING
function goTo(scene) {
  document.querySelectorAll(".scene").forEach(s => {
    s.classList.remove("active");
  });

  $(scene).classList.add("active");
  currentScene = scene;

  const numbers = {
    pond: "01 / 07",
    ribbon: "02 / 07",
    boat: "03 / 07",
    airport: "04 / 07",
    space: "05 / 07",
    moon: "06 / 07",
    dinner: "07 / 07",
    temple: "FINAL DESTINATION"
  };

  $("sceneNumber").textContent = numbers[scene] || "";

  if (scene === "boat") startBoat();
  if (scene === "airport") startCab();
  if (scene === "space") startSpace();
  if (scene === "moon") startMoon();

  if (scene === "temple") {
    startTemple();
  }
}

// MESSAGE DISPLAY
function showMessage(number, nextFunction) {
  currentMessage = number;

  $("messageTitle").textContent =
    `MESSAGE ${number + 1} ❤️`;

  $("messageBody").textContent = messages[number];

  $("messageNext").textContent =
    number === 5 ? "OUR JOURNEY ❤️" : "CONTINUE THE JOURNEY →";

  $("messageModal").classList.remove("hidden");

  $("messageNext").onclick = () => {
    $("messageModal").classList.add("hidden");
    if (nextFunction) nextFunction();
  };
}

// CAMERA FLASH
function flash() {
  $("flash").classList.remove("active");
  void $("flash").offsetWidth;
  $("flash").classList.add("active");
}

// POND RIPPLE
$("pond").addEventListener("click", event => {
  if (currentScene !== "pond") return;

  const x = event.clientX;
  const y = event.clientY;

  const ripple = document.createElement("div");
  ripple.className = "ripple";
  ripple.style.left = x + "px";
  ripple.style.top = y + "px";

  $("rippleLayer").appendChild(ripple);

  const drop = document.createElement("div");
  drop.className = "drop";
  drop.style.left = x + "px";
  drop.style.top = y + "px";

  $("rippleLayer").appendChild(drop);

  setTimeout(() => {
    ripple.remove();
    drop.remove();
  }, 2200);

  // First click reveals the first message
  if (!window.pondOpened) {
    window.pondOpened = true;
    setTimeout(() => {
      flash();
      showMessage(0, () => goTo("ribbon"));
    }, 700);
  }
});

// RIBBON CUTTING
$("cutRibbon").onclick = () => {
  $("ribbon").classList.add("cut");
  flash();

  setTimeout(() => {
    showMessage(1, () => {
      $("ribbon").classList.remove("cut");
      goTo("boat");
    });
  }, 900);
};

// BOAT MOVEMENT
function startBoat() {
  $("boat").classList.add("shake");

  setTimeout(() => {
    $("boat").classList.remove("shake");
  }, 1200);
}

// COAST OPTIONS
$("reachCoast").onclick = () => {
  $("reachCoast").classList.add("hidden");

  const options = document.createElement("div");
  options.className = "choice-row";

  options.innerHTML = `
    <button class="gold-btn" id="diveDeep">
      DIVE DEEP 🌊
    </button>
    <button class="outline-btn" id="flyHigher">
      FLY HIGHER ✈️
    </button>
  `;

  $("boat").querySelector(".scene-content").appendChild(options);

  $("diveDeep").onclick = () => {
    flash();
    goTo("pond");
    window.pondOpened = false;
    $("reachCoast").classList.remove("hidden");
  };

  $("flyHigher").onclick = () => {
    goTo("airport");
  };
};

// CAB
function startCab() {
  $("airport").classList.add("shake");

  setTimeout(() => {
    $("airport").classList.remove("shake");
  }, 1000);
}

// AIRPORT ARRIVAL AND FLIGHT PAYMENT
$("airportArrival").onclick = () => {
  flash();

  showMessage(2, () => {
    $("space").classList.add("shake");

    setTimeout(() => {
      $("space").classList.remove("shake");
      goTo("space");
    }, 1000);
  });
};

// SPACE
function startSpace() {
  const particles = $("particles");
  particles.innerHTML = "";

  for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = "3px";
    star.style.height = "3px";
    star.style.background = "white";
    star.style.borderRadius = "50%";
    star.style.boxShadow = "0 0 10px white";
    star.style.animation = `float ${2 + Math.random() * 5}s infinite alternate`;

    particles.appendChild(star);
  }
}

$("moonChoice").onclick = () => {
  flash();
  goTo("moon");
};

$("earthChoice").onclick = () => {
  flash();
  goTo("pond");
  window.pondOpened = false;
  $("reachCoast").classList.remove("hidden");
};

// MOON GRAVITY
function startMoon() {
  $("moon").classList.add("shake");

  setTimeout(() => {
    $("moon").classList.remove("shake");
  }, 1800);

  const scene = $("moon");

  if (!$("fallIntoSpace")) {
    const button = document.createElement("button");
    button.id = "fallIntoSpace";
    button.className = "outline-btn";
    button.textContent = "NOT YET... LET ME FLOAT 🌌";

    $("moon").querySelector(".scene-content").appendChild(button);

    button.onclick = () => {
      scene.classList.add("shake");

      setTimeout(() => {
        scene.classList.remove("shake");
        goTo("space");
      }, 1800);
    };
  }
}

// SAFE LANDING
$("stabilize").onclick = () => {
  flash();

  showMessage(3, () => {
    goTo("dinner");
  });
};

// DINNER MENU
$("serveFood").onclick = () => {
  selectedFood = Array.from(
    document.querySelectorAll("#menu input:checked")
  ).map(item => item.value);

  if (selectedFood.length === 0) {
    $("orderText").textContent =
      "Select at least one dish first! 🍽️";
    return;
  }

  dinnerServed = true;

  $("servedItems").textContent =
    selectedFood.map(food => "🍴 " + food).join("   ");

  $("orderText").textContent =
    "Your delicious dinner is served! ❤️";

  $("diningTable").classList.remove("hidden");
  $("partnerSection").classList.remove("hidden");

  $("serveFood").classList.add("hidden");
};

// INVITATION
$("invitePartner").onclick = () => {
  $("orderText").textContent =
    "A special invitation has been sent to Omswi Navadia! ❤️";

  $("invitePartner").textContent =
    "INVITATION ACCEPTED ❤️";

  $("invitePartner").disabled = true;

  $("finishDinner").classList.remove("hidden");
};

// FINISH DINNER
$("finishDinner").onclick = () => {
  showMessage(4, () => {
    flash();
    goTo("temple");
  });
};

// TEMPLE ATMOSPHERE
function startTemple() {
  const temple = $("temple");

  if (!temple.dataset.ready) {
    temple.dataset.ready = "true";

    for (let i = 0; i < 30; i++) {
      const petal = document.createElement("span");

      petal.textContent = "🌸";
      petal.style.position = "absolute";
      petal.style.left = Math.random() * 100 + "%";
      petal.style.top = "-30px";
      petal.style.fontSize = "18px";
      petal.style.pointerEvents = "none";
      petal.style.animation =
        `petalFall ${5 + Math.random() * 7}s linear infinite`;

      temple.appendChild(petal);
    }
  }
}

// FINAL WORSHIP
$("worship").onclick = () => {
  flash();

  $("worship").classList.add("hidden");
  $("finalReveal").classList.remove("hidden");

  showMessage(5, () => {
    // The final photograph and shlokas are now revealed.
    $("finalReveal").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
};

// ADD FALLING PETAL ANIMATION
const style = document.createElement("style");

style.textContent = `
@keyframes petalFall {
  0% {
    transform: translateY(-30px) rotate(0deg);
    opacity: 0;
  }
  15% { opacity: 1; }
  100% {
    transform: translateY(110vh) rotate(400deg);
    opacity: 0;
  }
}
`;

document.head.appendChild(style);

console.log("The journey is ready, JP! ❤️");
