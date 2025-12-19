const bulkCleanX = async () => {
    // Configurable delays (in milliseconds)
    const MIN_DELAY = 2000; 
    const MAX_DELAY = 5000;
    
    const getRandomDelay = () => Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY + 1) + MIN_DELAY);
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    console.log("🚀 Starting cleanup... Refresh the page to stop.");

    while (true) {
        const caret = document.querySelector('[data-testid="caret"]');
        const unretweet = document.querySelector('[data-testid="unretweet"]');
        const unlike = document.querySelector('[data-testid="unlike"]');

        if (unlike) {
            console.log("❤️ Unliking post...");
            unlike.click();
            await sleep(getRandomDelay());
        } 
        else if (unretweet) {
            console.log("🔁 Undoing Retweet...");
            unretweet.click();
            await sleep(800); 
            const confirmUnRT = document.querySelector('[data-testid="unretweetConfirm"]');
            if (confirmUnRT) confirmUnRT.click();
            await sleep(getRandomDelay());
        }
        else if (caret) {
            console.log("🗑️ Deleting Tweet...");
            caret.click();
            await sleep(800);
            
            const deleteBtn = document.evaluate('//span[contains(text(),"Delete")]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
            
            if (deleteBtn) {
                deleteBtn.click();
                await sleep(800);
                const confirmDelete = document.querySelector('[data-testid="confirmationSheetConfirm"]');
                if (confirmDelete) confirmDelete.click();
                await sleep(getRandomDelay());
            } else {
                console.log("⏭️ Item belongs to someone else. Scrolling past...");
                window.scrollBy(0, 400);
                await sleep(1500);
                // Remove the caret from view so we don't get stuck in a loop
                caret.remove(); 
            }
        } else {
            console.log("Scrolling to find more content...");
            window.scrollBy(0, 1000);
            await sleep(3000);
        }

        if (Math.random() > 0.95) {
            console.log("☕ Human behavior simulation: Taking a 10s break...");
            await sleep(10000);
        }
    }
};

bulkCleanX();