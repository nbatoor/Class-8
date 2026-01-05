function welcome()
{
    document.getElementById("w").innerHTML="Good morning.have a nice day";
}

function add(a,b)
{
    if(b== undefined)
  {
    b=100;
  }
  var c=a+b;
  document.getElementById("res").innerHTML=c;
  }

  function mul()
  {

    var res=function(a,b) { return a,b }
    answer=res(6,2);
    document.getElementById("exfun").innerHTML=answer;
  }