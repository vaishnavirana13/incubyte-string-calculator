export function add(numbers) {
  if (!numbers) return 0;

  let delimiter = /,|\n/;

 
  if (numbers.startsWith("//")) {
    const parts = numbers.split("\n");
    const delimiterPart = parts[0].replace("//", "");

  
    const matches = delimiterPart.match(/\[([^\]]+)\]/g);
    if (matches) {
      const delimiters = matches.map(d =>
        d
          .slice(1, -1)
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&") 
      );
      delimiter = new RegExp(delimiters.join("|"));
    } else {
    
      const escaped = delimiterPart.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      delimiter = new RegExp(escaped);
    }

    numbers = parts[1];
  }

  const nums = numbers
    .split(delimiter)
    .map(n => parseInt(n, 10))
    .filter(n => !isNaN(n));


  const negatives = nums.filter(n => n < 0);
  if (negatives.length > 0) {
    throw new Error(`negative numbers not allowed: ${negatives.join(",")}`);
  }


  return nums
    .filter(n => n <= 1000)
    .reduce((sum, n) => sum + n, 0);
}
