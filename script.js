  // Get the "Sort" button element from the HTML
  const sortButton = document.getElementById("sort");

  // Function that runs when the sort button is clicked
  const sortInputArray = (event) => {
      event.preventDefault(); // Prevents form submission or page reload if inside a form

      // Get all elements with the class "values-dropdown", convert to array using spread syntax
      // Then map each dropdown's value into a Number
      const inputValues = [
          ...document.getElementsByClassName("values-dropdown")
      ].map((dropdown) => Number(dropdown.value));

      // Sort the array in ascending numerical order
      const sortedValues = inputValues.sort((a, b) => {
          return a - b; // Returns negative if a < b, positive if a > b, 0 if equal
      });

      // Update the UI with the sorted numbers
      updateUI(sortedValues);
  }

  // Function to display numbers in the output section
  const updateUI = (array = []) => {
      array.forEach((num, i) => {
          // Get each output slot (by its id like "output-value-0", "output-value-1", etc.)
          const outputValueNode = document.getElementById(`output-value-${i}`);
          outputValueNode.innerText = num; // Update the text with the number
      })
  }

  // Bubble Sort algorithm — repeatedly swaps adjacent items if they are in the wrong order
  const bubbleSort = (array) => {
      for (let i = 0; i < array.length; i++) {
          for (let j = 0; j < array.length - 1; j++) {
              if (array[j] > array[j + 1]) {
                  // Swap the elements
                  const temp = array[j];
                  array[j] = array[j + 1];
                  array[j + 1] = temp;
              }
          }
      }
      return array;
  }

  // Selection Sort algorithm — finds the smallest element and swaps it into the correct position
  const selectionSort = (array) => {
      for (let i = 0; i < array.length; i++) {
          let minIndex = i; // Assume the current index is the smallest
          for (let j = i + 1; j < array.length; j++) {
              if (array[j] < array[minIndex]) {
                  minIndex = j; // Update the smallest element's index
              }
          }
          // Swap the smallest element found with the current element
          const temp = array[i];
          array[i] = array[minIndex];
          array[minIndex] = temp;
      }
      return array;
  }

  // Insertion Sort algorithm — builds the sorted array one element at a time
  const insertionSort = (array) => {
      for (let i = 1; i < array.length; i++) {
          const currValue = array[i]; // The value we want to insert
          let j = i - 1;
          // Shift elements to the right until we find the correct position
          while (j >= 0 && array[j] > currValue) {
              array[j + 1] = array[j];
              j--;
          }
          // Insert currValue in the correct position
          array[j + 1] = currValue;
      }
      return array;
  }

  // Add event listener to run sortInputArray when the sort button is clicked
  sortButton.addEventListener("click", sortInputArray);