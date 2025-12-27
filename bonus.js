function repeatLetters(arr) {
  if (arr.length === 0) {
    console.log("array not found");
  }

  let test = arr[0];

  for (let i = 1; i < arr.length; i++) {
    while (arr[i].indexOf(test) !== 0) {
      test = test.slice(0, -1);
      if (test === "") {
        console.log("not repeat letter");
      }
    }
  }

  console.log(test);
}
repeatLetters(["flower", "flow", "flight"]);
