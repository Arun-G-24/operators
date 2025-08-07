// let string="Arun"
// let ra=Math.floor(Math.random()*string,length)
// let print=string[ra]
// console.log(print)
// let num=5
// let cost=95
// let print=(`YOU HAVE ${num} ITEMS IN YOUR CART.\n YOUR BILL AMOUNT IS ${"$"+cost}`)
// console.log(print)

 const btn = document.getElementById('btn');
    btn.addEventListener('click', displayValues);

    function displayValues() {
      const a = Number(document.getElementById('ans1').value)
      const b = Number(document.getElementById('ans2').value)
      const input = document.getElementById('input')
      const operator = input.options[input.selectedIndex].value

    

      switch (operator) {
        case '+':
          result = a + b;
          break;
        case '-':
          result = a - b;
          break;
        case '*':
          result = a * b;
          break;
        case '/':
          result = a / b;
          break;
        default:
          result = 'Invalid operation';
      }

      document.getElementById('result').textContent = `Result: ${result}`;
    }
