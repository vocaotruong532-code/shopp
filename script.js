$(document).ready(function(){

    let count = 0;

    // CLICK THÊM GIỎ HÀNG
    $(".add-cart").click(function(){

        count++;

        // HIỂN THỊ SỐ LƯỢNG
        $("#cart-count").text(count);


        // LẤY TÊN SẢN PHẨM
        let productName = $(this).siblings("h2").text();


        // THÔNG BÁO
        alert(productName + " đã thêm vào giỏ hàng");


        // HIỆU ỨNG NÚT
        $(this)
            .text("Đã thêm")
            .css({
                background:"green"
            });

    });

});