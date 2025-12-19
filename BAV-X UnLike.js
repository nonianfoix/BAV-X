const bulkUnlikeX = async () => {
    // Configurable delays (in milliseconds)
    const minDelay = 2000; 
    const maxDelay = 4500;
    
    const getJitter = () => Math.floor(Math.random() * (maxDelay - minDelay + 1) + minDelay);
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    let unlikeCount = 0;

    console.log("🚀 Unlike script started. Navigate to your Likes tab. Refresh to stop.");

    while (true) {
        // Targets the 'Unlike' button specifically
        const unlikeButton = document.querySelector('[data-testid="unlike"]');

        if (unlikeButton) {
            unlikeButton.click();
            unlikeCount++;
            console.log("❤️ Action: Unliked post. Total this session: " + unlikeCount);
            
            // Wait for the action to register before moving to the next
            await wait(getJitter());
        } else {
            // If no buttons are found, scroll down to load more likes
            console.log("🔍 Searching for more likes...");
            window.scrollBy(0, 1000);
            await wait(3000);
            
            // Check if we've reached the end of the timeline or a rate limit
            const endOfContent = document.evaluate('//span[contains(text(),"Retry")]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
            if (endOfContent) {
                console.log("🛑 End of content or rate limit reached. Stopping.");
                break;
            }
        }

        // Random break to mimic human browsing behavior
        if (Math.random() > 0.90) {
            console.log("☕ Status: Taking a brief human-simulated break...");
            await wait(8000);
        }
    }
};

bulkUnlikeX();