function checkDiscount(){
    let budget = document.getElementById("none!").value;
    let displs = budget * .2;

    document.getElementById("checkDiscountBtn").innerHTML = `
    <div id="brands" class="container">
            <p>Recommended Brands:</p>
            <button type="button" class="btn btn-outline-info">Acer</button>
            <button type="button" class="btn btn-outline-info">Asus</button>
            <button type="button" class="btn btn-outline-info">Lenovo</button>
            <br>
            <div id="ED">
            Eligible Discount: <button type="button" class="btn btn-info">14000.00</button>
            </div>
        </div>
' + displs;
}