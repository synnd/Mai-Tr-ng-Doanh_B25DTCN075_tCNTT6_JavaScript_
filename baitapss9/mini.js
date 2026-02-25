let names = ["iPhone 15", "Galaxy S24", "Xiaomi 14", "Oppo Reno 11", "Sony 1 V", "Nokia C20"];
let prices = [1200, 1100, 800, 450, 1300, 90];
let stocks = [25, 15, 0, 40, 5, 100];

let choice;
do {
    choice=+prompt(`
    1. Lọc danh sách sản phẩm cao cấp
    2. Kiểm định trạng thái dữ liệu
    3. Phân tích vốn hóa
    4. Triển khái chiến dịch triết khấu
    5. Truy vấn sản phẩm từ kho theo từ khóa
    6. Báo cáo tình trạng tồn kho
    0. Thoát chương trình`);

    switch (choice) {
        case 1:
            filterPremiumProduct();
            break;
        case 2:
            checkDataStatus();
            break;
        case 3:
            calculateValue();
            break;
        case 4:
            applyDiscount();
            break;
        case 5:
            searchProduct();
            break;
        case 6:
            reportStockStatus();
            break;
        case 0:
            alert("Thoát chương trình.");
            break;
        
        default:
            alert("Lựa chọn không hợp lệ.");
            break;
    }
} while (choice!==0);

function filterPremiumProduct() {
    let filterProductPrices = prices.filter((element,index)=>element>500);
    console.log(filterProductPrices);
    
    // if (filterProductPrices.length>0) {
    //     filterProductPrices.forEach((element,index)=>{
    //     console.log(`${names[index]} Gía ${element}`);
    // });
    // } else {
    //     console.log("Không có sản phầm thỏa mãn");
        
    // }
   
 }

function checkDataStatus(){
    let zeroProduct=stocks.some(element=>element===0)
    console.log(`Có sản phẩm hết hàng: ${zeroProduct? "Có":"Không"}`);
    let all100=stocks.every(element=>element>100);
    console.log(`Các sản phẩm trên 100: ${all100? "Có":"Không"}`);
}

function calculateValue() {
    let totalprices=stocks.reduce((acc,cur,index)=>{
        return acc + prices[index]*cur;
    },0);
    console.log(totalprices);
}

function applyDiscount() {
    let appDiscounts=prices.map((element,index)=>{
        return element*0.9;
    });
    console.log(appDiscounts);
  }

  function searchProduct(){
    let key=prompt("Nhập tên sản phẩm");
    if (!key|| key.trim()==="") {
        alert("Không hợp lệ");
        return;
    }
    names.forEach((element,index)=>{
        if (element.toLowerCase().includes(key.toLowerCase())) {
            console.log(`${element} Gía ${prices[index]} Tồn kho ${stocks[index]}`);
        } else {
            console.log("Khoog timg thấy sản phẩm");
        }
    })
  }

   function reportStockStatus(){
    let report = stocks.map((stocks,index)=> stocks>0? "Còn hàng": "Hết hàng");
    report.forEach((element,index)=>{
        console.log(`${names[index]} Trạng thái: ${element}`);

    })
    
   }
