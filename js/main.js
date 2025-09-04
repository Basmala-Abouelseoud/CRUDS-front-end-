//CRUDS ==> store management system اقدر اتحكم في المنتجات او ادير المخزن
// C ==> Create بيدخل بيانات المنتج
// R ==> Read يعرض المنتج
// U ==> Update يعدل في البيانات 
// D ==> Delete يمسح المنتج
// S ==> Search يعمل سيرش على المنتج


//LocalStorage and SessionStorage
// localStorage.setItem('userName','ahmed ali');
// localStorage.setItem('age', '30');
// localStorage.setItem('gender','male')
// //console.log(localStorage.getItem('salary')); //null
// //localStorage.removeItem('gender')
// //localStorage.clear();
// console.log(localStorage.length);
// //لو عايزه اعدل على حاجه بديها الكي عادي وبغير في الفاليو
// sessionStorage.setItem('useName','Basmala')

//local storage
// JSON.stringify //convert to string
// parse ==> convert from string to the origin type [here is object]
// localStorage.setItem('product2',JSON.stringify(product))
// console.log(JSON.parse(localStorage.getItem('product2')));



var productNameInput = document.getElementById('productName')
var productPriceInput = document.getElementById('productPrice')
var productCategoryInput = document.getElementById('productCategory')
var productDescInput = document.getElementById('productDesc')
var productImageInput = document.getElementById('productImage')
var rowData = document.getElementById("rowData");
var productSearchInput = document.getElementById("searchInput");
var saveBtn = document.getElementById("saveBtn");
var addBtn = document.getElementById("addBtn");





//handling the null
if(localStorage.getItem('products') != null){
var productList = JSON.parse(localStorage.getItem('products'))
displayProduct(productList);
}else{
  var  productList=[];
}


function addProduct(){
if(validateForm(productNameInput) && validateForm(productPriceInput) && validateForm(productCategoryInput) && validateForm(productDescInput) && validateForm(productImageInput)){
var product={
 name:productNameInput.value,
 price:productPriceInput.value,
 category:productCategoryInput.value,
 desc:productDescInput.value,
 image:`images/`+productImageInput.files[0]?.name
}
productList.push(product);
console.log(productList);
clearForm();
localStorage.setItem("products",JSON.stringify(productList));
displayProduct(productList);

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});
Toast.fire({
  icon: "success",
  title: "Your product added successfully!"
});

}else{
  const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});
Toast.fire({
  icon: "error",
  title: "Check your inputs again!"
});
}}

function clearForm(){
productNameInput.value = null
productPriceInput.value = null
productCategoryInput.value = null
productDescInput.value = null
productImageInput.value = null

   // إزالة الكلاسات الخاصة بالفاليديشن
    let inputs = document.querySelectorAll("input, textarea");
    inputs.forEach(input => {
        input.classList.remove("is-valid", "is-invalid");
    });
}

function displayProduct(arr){
    var cartoona = ``;
for(var i=0; i<arr.length;i++)
{
        // rowData.innerHTML=
        cartoona+=
`  <div class="col-lg-4 col-md-6">
             <div class="inner">
                <div class="card border-0 shadow-lg">
  <img src="${arr[i].image}" class="card-img-top" alt="${arr[i].name}">
  <div class="card-body">

  <div class="d-flex justify-content-center align-items-center">
    <span class="badge text-bg-primary text-light ">Product Number : ${i+1}</span>
  </div>
    <h5 class="card-title">${arr[i].name}</h5>
    <p class="card-text">${arr[i].desc}</p>
    <h6><span class="fw-bold">Price :</span>$${arr[i].price}</h6>
    <h6><span class="fw-bold">Category :</span> ${arr[i].category}</h6>
<div class="d-flex justify-content-around">
<button onclick="setFormForUpdate(${i})" type="button" class="btn btn-outline-warning">Update</button>  
<button type="button" onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button> 
</div> 
</div>
</div>
             </div>
         </div>
         `
}

 rowData.innerHTML=cartoona;

}

function deleteProduct(index){
productList.splice(index,1); //remove

localStorage.setItem("products",JSON.stringify(productList))
displayProduct(productList);

  
}

//one of string Method:
// var text = 'basmala Atef';
// console.log(text.toLowerCase().includes('Bas'.toLowerCase()));


//real time search
function searchProduct(){
    var searchResult = [];
    for(var i=0; i<productList.length ; i++){
if(productList[i].name.toUpperCase().includes(productSearchInput.value.toUpperCase())){
searchResult.push(productList[i])
}
    }
    displayProduct(searchResult);
}

var currentIndex; 

function setFormForUpdate(Index){
    currentIndex = Index; 
productNameInput.value = productList[Index].name;
productPriceInput.value = productList[Index].price;
productCategoryInput.value = productList[Index].category;
productDescInput.value = productList[Index].desc;

saveBtn.classList.remove("d-none")
addBtn.classList.add("d-none")

window.scrollTo({
  top: 0,
  behavior: "smooth"
});
}

function saveUpdate(){
productList[currentIndex].name = productNameInput.value;
productList[currentIndex].price = productPriceInput.value;
productList[currentIndex].category = productCategoryInput.value;
productList[currentIndex].desc = productDescInput.value;

   if (productImageInput.files.length > 0) {
        productList[currentIndex].image = "images/" + productImageInput.files[0].name;
    }


localStorage.setItem("products", JSON.stringify(productList));
displayProduct(productList);
clearForm();
saveBtn.classList.add("d-none")
addBtn.classList.remove("d-none")

} 

function validateForm(element){
 console.log(element.id);
var regex = {
  productName: /^[A-Z][\w-]{3,13}(?:\s\w+)*$/,
  productPrice: /^([1-9][0-9]{2,4}|100000)$/,
  productCategory: /^(Mobile|TV|Laptop)$/i,
  productDesc: /^[\w\s-,/]{4,300}$/,
  productImage:/^.{1,}\.(jpeg|jpg|png|svg|webp)/
}
console.log(regex[element.id]);


if(regex[element.id].test(element.value)){
  element.classList.add('is-valid')
 element.classList.remove('is-invalid')
element.nextElementSibling.classList.add('d-none');
return true;
}else{
  element.classList.remove('is-valid')
  element.classList.add('is-invalid')
element.nextElementSibling.classList.remove('d-none');
return false;
}
}

