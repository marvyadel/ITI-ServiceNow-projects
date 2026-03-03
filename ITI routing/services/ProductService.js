 app.service("productService",function($http){
            const apilink="https://blfykadbvypjxothqybn.supabase.co/rest/v1/products";
            const apikey="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJsZnlrYWRidnlwanhvdGhxeWJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NzM5MjIsImV4cCI6MjA4ODA0OTkyMn0.alIyxl67zb7g-hytg0qp0t7vfQfRWOPkLPERWKiIamc";
            const headers={
            "apikey": apikey,   
            "Authorization": "Bearer " + apikey,
            "Content-Type": "application/json"}

            this.getProducts = function() {
                return $http.get(apilink, { headers: headers });
            this.getUserById=function(id){
                return $http.get(apilink + "?id=eq"+id,comfig)
            }
            }})
