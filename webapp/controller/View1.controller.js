sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("crudv2.controller.View1", {
        onInit() {
         
           this.onReadProduct(); 
        },

        onReadProduct: function(){
         var oModel= this.getOwnerComponent().getModel();
         this.getView().setModel(oModel)

         oModel.read("/Products", {
            success: function (odata) {
                console.log(odata);
               
            },
            error: function (oError) {
                console.log(oError);
               
            }
        }               
    )},
    onCreatePost:function(){
        var oModel=this.getView().getModel();
        
       var sId= this.byId("PIdInput").getValue();
       var sName = this.byId("PNameInput").getValue();

      var opayload={
        ID : sId,
        Name : sName
      };

      oModel.create("/Products",opayload, {
        success: function (odata) {
            console.log(odata);
        },
        error: function (oError) {
            console.log(oError);
           
        }
      });
    }
    });
});