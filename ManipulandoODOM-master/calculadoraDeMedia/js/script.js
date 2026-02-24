 function calcular() {
            let n1 = document.getElementById("nota1").value;
            let n2 = document.getElementById("nota2").value;
            let n3 = document.getElementById("nota3").value;
            
          
            n1 = parseFloat(n1);
            n2 = parseFloat(n2);
            n3 = parseFloat(n3);
            
            
            let media = (n1 + n2 + n3) / 3;
        }