Hypothesis: 
I believe the problem is that the async function returns a Promise instead of immediately returning the name. The code assigns that Promise directly to the textContent property without waiting for it to finish. I think using await will fix the problem because it waits for the Promise to resolve before assigning the actual name to the page.
Repair: 
We repaired the code by adding an asynchronous function called showName() and using await when calling getName(). This allows the program to wait for the Promise to finish before placing the name on the webpage.
Explanation: 
The original code displayed [object Promise] because it tried to assign a Promise directly to the webpage instead of waiting for the actual value. Since getName() is an asynchronous function, it returns a Promise containing the name. Using await allows JavaScript to retrieve the resolved value, "Ari", before displaying it. This fixes the problem and makes the name appear correctly on the webpage.