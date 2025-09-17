document.getElementById('trip-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const destination = document.getElementById('destination').value;
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    const activities = document.getElementById('activities').value;
    const budget = document.getElementById('budget').value;

    document.getElementById('results').classList.remove('hidden');
    
    const planOutput = document.getElementById('plan-output');
    planOutput.innerHTML = `
        <div class="result-card bg-white p-6 rounded-lg shadow">
            <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/902f6b5a-7d09-4440-b05c-d609534a0715.png" alt="Realistic travel postcard-style image of ${destination} featuring iconic landmarks like [describe specific], vibrant local culture with bustling streets, diverse cuisine displayed, and welcoming atmosphere under clear skies in daytime" class="w-full h-48 object-cover rounded-md mb-4" />
            <h3 class="text-xl font-semibold mb-2">${destination} itinerary</h3>
            <p class="text-gray-600 mb-4">From ${startDate} to ${endDate}</p>
            <ul class="list-disc list-inside">
                <li>Explore top sights with ${activities} focus</li>
                <li>Budget breakdown: ~${budget / 2} on accommodations, ~${budget / 4} on food, ~${budget / 4} on activities</li>
                <li>Suggested itinerary: Day 1 sightseeing, Day 2 ${activities}, etc.</li>
            </ul>
        </div>
        <div class="result-card bg-white p-6 rounded-lg shadow">
            <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/cd906b93-6ded-4528-9cac-bdea779af939.png" alt="Illustrative infographic showing travel tips like packing light with carry-on luggage, staying hydrated during flights, using local transportation apps, and exploring offbeat spots with a map overlay and checklist icons" class="w-full h-48 object-cover rounded-md mb-4" />
            <h3 class="text-xl font-semibold mb-2">Travel Tips</h3>
            <ul class="list-disc list-inside">
                <li>Pack weather-appropriate clothes</li>
                <li>Book flexible transport</li>
                <li>Learn basic local phrases</li>
            </ul>
        </div>
        <div class="result-card bg-white p-6 rounded-lg shadow">
            <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/49feb0c7-9620-4adb-a6cd-3cc9a22e25ce.png" alt="Bar graph illustration comparing costs for flights, hotels, and food in ${destination}, with savings suggestions like off-season travel, budget airlines, and local eateries, using green and red bars for visual impact" class="w-full h-48 object-cover rounded-md mb-4" />
            <h3 class="text-xl font-semibold mb-2">Cost Savings Plan</h3>
            <ul class="list-disc list-inside">
                <li>Use travel rewards for discounts</li>
                <li>Eat at local markets to save ~30%</li>
                <li>Opt for affordable tours</li>
            </ul>
        </div>
    `;

    // Smooth scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
});
