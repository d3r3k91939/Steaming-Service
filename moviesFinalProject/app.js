function renderMovies (filter) {
    const moviesWrapper = document.querySelector(".dc__movies")

    const movies = dcMovies()

    if (filter === "HIGH_TO_LOW") {
        movies.sort((a, b) => b.price - a.price || b.discountPrice - a.discountPrice)
    }

    else if (filter === "LOW_TO_HIGH") {
        movies.sort((a, b) => a.price - b.price || a.discountPrice - b.discountPrice)
    }
    else if (filter === "RATING") {
        movies.sort((a, b) => b.rating - a.rating)
    }

    else if (filter === "TITLE") {
        movies.sort((a, b) => a.title.localeCompare(b.title))
    }

    const movieList = movies.map((movie) => {
        return `<div class="movie">
                    <div class="movie__wrapper">
                        <img class="movie__img" src="${movie.url}" alt="">
                    </div>
                        <div class="movie__description">
                            <h1 class="movie__title">
                                ${movie.title}
                            </h1>
                            <h3 class="movie__price">
                                $${movie.price}
                            </h3>
                        </div>
                    </div>
                </div>`
    }).join("")

    moviesWrapper.innerHTML = movieList
}

function ratings (rating) {
    let ratingHTML = "";
    for (let i = 0; i < Math.floor(rating); ++i) {
        ratingHTML += '<i class="fas fa-star"></i>\n'
    }

    if (!Number.isInteger(rating)) {
        return '<i class="fas fa-star-half-alt"></i>\n'
    }
    return ratingHTML
}

function pricing (price, discountPrice) {
    if (!discountPrice) {
        return `${price}`
    }
    return `${discountPrice}`
}

setTimeout (() => {
    renderMovies()
}, 1000)

function filterMovies (event) {
    renderMovies(event.target.value)
}

function dcMovies () {
    return [
        {
            title: `Batman Begins`,
            url: "./assets/batman__begins.jpg",
            rating: 5,
            price: 30.78,
            discountPrice: 3
        },
        {
            title: `Batman: The Dark Knight`,
            url: "./assets/the__dark--knight.jpg",
            stars: ``,
            rating: 5,
            price: 50.78,
            discountPrice: null
        },
        {
            title: `Batman: The Dark Knight Rises`,
            url: "./assets/the__dark--knight-rises.webp",
            rating: 3,
            price: 10,
            discountPrice: null
        },
        {
            title: `Batman: The Animated Series`,
            url: "./assets/btas.jpg",
            rating: 5,
            price: 60.99,
            discountPrice: null
        },
        {
            title: `Batman: Mask Of The Phatasm`,
            url: "./assets/mask__of--the-phantasm.jpg",
            rating: 5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Superman Returns`,
            url: "./assets/superman__returns.jpg",
            rating: 4,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Superman`,
            url: "./assets/superman__2026.jpg",
            rating: .5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Superman: The Movie `,
            url: "./assets/superman__the--movie.jpg",
            stars: `Christopher Reeves`,
            rating: 5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `The Batman`,
            stars: `Robert Pattison`,
            url: "./assets/the__batman.jpg",
            rating: 2,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Batman/Superman: Public Enemies`,
            url: "./assets/public__enemies.jpg",
            stars: `Kevin Conroy, 
            <br>
            Mark Hamill`,
            rating: 5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Justice League: blu-ray`,
            url: "./assets/zs__jl.jpg",
            stars: `
            Henry Cavill
            <br>
            Ben Affleck`,
            rating: 4,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Man Of Steel`,
            url: "./assets/man__of--steel.jpg",
            stars: `Henry Cavill`,
            rating: 5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Shazam`,
            url: "./assets/shazam.jpg",
            stars: `Zachary Levi`,
            rating: 5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Wonder Woman`,
            url: "./assets/wonder__woman.jpg",
            stars: `Gal Godot`,
            rating: 4.9,
            price: 20.99,
        },
        {
            title: `Wonder Woman '84`,
            stars: `Gal Godot`,
            url: "./assets/wonder__woman--84.jpg",
            stars: `Gal Godot`,
            rating: 1.5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Arrow`,
            url: "./assets/arrow.jpg",
            stars: `Stephen Amell`,
            rating: 5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Flash`,
            url: "./assets/the-flash.webp",
            stars: `Grant Gustin`,
            rating: 4.5,
            price: 20.99,
            discountPrice: null
        },
        {
            title: `Supergirl`,
            url: "./assets/supergirl.jpg",
            stars: `Melissa Benoist`,
            rating: 4.2,
            price: 20.99,
            discountPrice: null
        },
    ]
}



// async function main() {
//     const kalEl = document.querySelector(".movies")
//     const response = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=d5473654&s=batman")
//     const data = await response.json()
//     console.log(data)
//     kalEl.innerHTML = data.Search.map((movie) => movies(movie)).join("")
//     console.log(kalEl);
// }

// main()

// function movies (movie) {
//     return `<div class="movie">
//                 <div class="movie__wrapper">
//                     <img class="movie__img" src="" alt="">
//                 </div>
//                     <div class="movie__description">
//                         <h1 class="movie__title">
//                             ${movie.title}
//                         </h1>
//                         <span class="movie__price">
//                             $${movie.price}
//                         </span>
//                     </div>
//                 </div>
//             </div>`
// }