// hi my name is ezzbyte = string

// first letter of every word will be in uppercase

// adding hash in everything

function generatingHash(string) {
  let change = string.split(" ");
  change = change.map((word) => word.replace(word[0], word[0].toUpperCase()));
  change = `#${change.join(" ")}`;
  return change;
}

console.log(generatingHash("hi my name is ezzbyte"));
