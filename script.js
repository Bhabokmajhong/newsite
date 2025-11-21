function scrollToDestinations() {
    const section = document.getElementById('destinations');
    section.scrollIntoView({ behavior: 'smooth' });
    console.log("User scrolled to destinations.");
}