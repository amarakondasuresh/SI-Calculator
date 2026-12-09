function calc(){
    let principle=Number(document.getElementById('Principle').value);
    let time=Number(document.getElementById('Time').value);
    let ROI=Number(document.getElementById('Interest').value);

    let si=(principle*time*ROI)/100;

    document.getElementById('show_int').innerText=`interest: ${si}`;

    let total=principle+si
    document.getElementById('show_total').innerText=`total: ${total}`;
}