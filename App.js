

const mockMovies = [
    { id: 1, title: "Inception", year: "2010", genre: "Sci-Fi", poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500", rating: "8.8" },
    { id: 2, title: "Interstellar", year: "2014", genre: "Sci-Fi", poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500", rating: "8.6" },
    { id: 3, title: "The Dark Knight", year: "2008", genre: "Action", poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500", rating: "9.0" },
    { id: 4, title: "Avatar: The Way of Water", year: "2022", genre: "Aventure", poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500", rating: "7.6" }
];

const moviesGrid = document.getElementById('movies-grid');
const searchInput = document.getElementById('search-input');

// فانكشن لعرض الأفلام في الـ DOM
function displayMovies(movies) {
    moviesGrid.innerHTML = '';
    
    if(movies.length === 0) {
        moviesGrid.innerHTML = `<p class="col-span-full text-center text-gray-500 py-10">Aucun film trouvé.</p>`;
        return;
    }

    movies.forEach(movie => {
        const movieCard = `
            <div class="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-700">
                <img src="${movie.poster}" alt="${movie.title}" class="w-full h-64 object-cover">
                <div class="p-4">
                    <span class="text-xs font-bold uppercase tracking-wide text-indigo-400 bg-indigo-900 bg-opacity-50 px-2 py-1 rounded">${movie.genre}</span>
                    <h3 class="font-semibold text-lg mt-2 text-white truncate">${movie.title}</h3>
                    <div class="flex justify-between items-center mt-3 text-sm text-gray-400">
                        <span>${movie.year}</span>
                        <span class="flex items-center text-yellow-400">
                            ⭐ <span class="ml-1 text-white font-medium">${movie.rating}</span>
                        </span>
                    </div>
                </div>
            </div>
        `;
        moviesGrid.innerHTML += movieCard;
    });
}

// تشغيل الفلتر والبحث عند الكتابة
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredMovies = mockMovies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm) || 
        movie.genre.toLowerCase().includes(searchTerm)
    );
    displayMovies(filteredMovies);
});

// العرض الأولي للأفلام عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
    displayMovies(mockMovies);
});