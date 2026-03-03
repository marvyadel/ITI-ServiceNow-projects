var app = angular.module("productApp", ["ngRoute"]);

app.config(function($routeProvider) {
    $routeProvider
    
    .when("/products", {
        templateUrl : "views/products.html",
        controller: "ProductController"
    })
    .when("/about", {
        templateUrl : "views/about.html",
        
    })
    .when("/productDetail/:id",{
        templateUrl: "view/productDetail.html",
        controller: "ProductDetailController"
    })
    .otherwise({
        redirectTo: "/products"
    }); 
});