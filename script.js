// ==================== GIF FILE ====================
const gifURL = 'gif1.gif';
// ==================================================

function goToPage(pageNumber) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the selected page
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Function to set the letter content
function setLetter(letterText) {
    const letterContent = document.getElementById('letterContent');
    letterContent.innerText = letterText;
}

// Function to set the GIF URL
function setGif(gifUrl) {
    const gifImage = document.getElementById('gifImage');
    gifImage.src = gifUrl;
}

// Automatically load the GIF when page loads
window.addEventListener('load', function() {
    if (gifURL) {
        setGif(gifURL);
    }
});
