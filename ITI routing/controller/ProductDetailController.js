app.controller("productDetailController",function($scope,$routeParams,ProductService){
    $scope.name="AngularJS";
    $scope.productId= $routeParams.id;
    console.log($scope.productId);
    ProductService.getProuductById($scope.productId).then(function(response){
        $scope.product=response.data[0];
    })
    .catch(function(error){
        console.log(error);
    })



    
})