var a=5; //5 is a Number datatype 
var b=7;
var c=String(a)+String(b);
document.write(c+"<br>");
var word = "hai how are you?"
var pos = word.search("are")
document.write("are position: " + pos + "<br>")
var news = word.replace("hai how are you?", "Good morning how are you?")
document.write(news + "<br>")
try 
{
    addalert("welcomegue!");
}
catch(err)
{
    document.write(err.message)
}