/* simulateur de gains (page d'accueil) */
(function(){var r=document.getElementById("nb");if(!r)return;var f=new Intl.NumberFormat("fr-FR");
function m(){var n=+r.value;document.getElementById("nb-v").textContent=f.format(n);document.getElementById("gain-v").textContent=f.format(n*12)+" €";}
r.addEventListener("input",m);m();})();
