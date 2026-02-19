const planets = {
    mercury: {
        name: "MERCURY",
        description: "Mercury is the first planet from the Sun and the smallest in the Solar System. It is a rocky planet with a trace atmosphere and a surface gravity slightly higher than that of Mars. The surface of Mercury is similar to Earth's Moon, being cratered, with an expansive rupes system generated from thrust faults, and bright ray systems, formed by ejecta.",
        rotation: "1407.6 hours",
        revolution: "88 days",
        radius: "2439 km",
        gravity: "3.7 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg"
    },

    venus: {
        name: "VENUS",
        description: "Venus is the second planet from the Sun.Venus, though, is significantly different, especially as it has no liquid water, and its atmosphere is far thicker and denser than that of any other rocky body in the Solar System. The atmosphere is composed mostly of carbon dioxide and has a thick cloud layer of sulfuric acid that spans the whole planet.",
        rotation: "5832 hours",
        revolution: "225 days",
        radius: "6051 km",
        gravity: "8.87 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg"
    },

    earth: {
        name: "EARTH",
        description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. This is made possible by Earth being an ocean world, the only one in the Solar System sustaining liquid surface water. Almost all of Earth's water is contained in its global ocean, covering 70.8% of Earth's crust. The remaining 29.2% of Earth's crust is land, most of which is located in the form of continental landmasses within Earth's land hemisphere. ",
        rotation: "24 hours",
        revolution: "365 days",
        radius: "6371 km",
        gravity: "9.8 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg"
    },

    mars: {
        name: "MARS",
        description: "Mars is the fourth planet from the Sun. Fine dust is prevalent across the surface and the atmosphere, being picked up and spread at the low Martian gravity even by the weak wind of the tenuous atmosphere. The terrain of Mars roughly follows a north-south divide, the Martian dichotomy, with the northern hemisphere mainly consisting of relatively flat, low lying plains, and the southern hemisphere of cratered highlands.",
        rotation: "24.6 hours",
        revolution: "687 days",
        radius: "3389 km",
        gravity: "3.7 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg"
    },

    jupiter: {
        name: "JUPITER",
        description: "Jupiter is the fifth planet from the Sun, and the largest in the Solar System. It is a gas giant with a mass nearly 2.5 times that of all the other planets in the Solar System combined and slightly less than one-thousandth the mass of the Sun. Its diameter is 11 times that of Earth and a tenth that of the Sun.",
        rotation: "9.9 hours",
        revolution: "4333 days",
        radius: "69911 km",
        gravity: "24.8 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg"
    },

    saturn: {
        name: "SATURN",
        description: "Saturn is the sixth planet from the Sun and the second-largest in our solar system, known for its extensive, complex ring system. As a gas giant primarily made of hydrogen and helium, it has no solid surface and is the least dense planet—so light it would float in water. It features over 100 moons, including the smog-covered Titan and the geyser-spraying Enceladus, and has an orbital period of roughly 29.5 Earth years. ",
        rotation: "10.7 hours",
        revolution: "10759 days",
        radius: "58232 km",
        gravity: "10.4 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg"
    },

    uranus: {
        name: "URANUS",
        description: "Uranus has the third-largest diameter and fourth-largest mass among the Solar System's planets. Based on current models, inside its volatile mantle layer is a rocky core, and a thick hydrogen and helium atmosphere surrounds it.",
        rotation: "17 hours",
        revolution: "30687 days",
        radius: "25362 km",
        gravity: "8.7 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg"
    },

    neptune: {
        name: "NEPTUNE",
        description: "Neptune is the eighth and most distant planet from the Sun, classified as an ice giant due to its composition of water, ammonia, and methane ices over a solid core. Located over 2.7 billion miles from Earth, it is cold, dark, and whipped by supersonic winds reaching 1,200 mph. It is known for its intense blue color, 16 known moons (including Triton), a faint ring system, and a 165-year orbit. ",
        rotation: "16 hours",
        revolution: "60190 days",
        radius: "24622 km",
        gravity: "11.2 m/s²",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg"
    }
};

function changePlanet(name) {
    const planet = planets[name];

    document.getElementById("name").innerText = planet.name;
    document.getElementById("description").innerText = planet.description;
    document.getElementById("rotation").innerText = planet.rotation;
    document.getElementById("revolution").innerText = planet.revolution;
    document.getElementById("radius").innerText = planet.radius;
    document.getElementById("gravity").innerText = planet.gravity;
    document.getElementById("planet-img").src = planet.image;
}
