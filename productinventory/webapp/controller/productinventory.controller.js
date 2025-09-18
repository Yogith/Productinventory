sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, MessageToast, MessageBox, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("productinventory.controller.productinventory", {
        onInit() {
            let oData = {
                Products: [
                    { ProductID: "1", Name: "Laptop", Category: "Electronics", Quantity: "25", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "2", Name: "Office Chair", Category: "Furniture", Quantity: "32", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "3", Name: "Smartphone", Category: "Electronics", Quantity: "40", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "4", Name: "Dining Table", Category: "Furniture", Quantity: "6", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "5", Name: "Headphones", Category: "Electronics", Quantity: "12", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "6", Name: "Sofa Set", Category: "Furniture", Quantity: "15", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "7", Name: "Television", Category: "Electronics", Quantity: "0", Status: "Out of Stock", StatusState: "Error" },
                    { ProductID: "8", Name: "Bookshelf", Category: "Furniture", Quantity: "0", Status: "Out of Stock", StatusState: "Error" },
                    { ProductID: "9", Name: "Refrigerator", Category: "Appliances", Quantity: "18", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "10", Name: "Bed Frame", Category: "Furniture", Quantity: "18", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "11", Name: "Washing Machine", Category: "Appliances", Quantity: "7", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "12", Name: "Wardrobe", Category: "Furniture", Quantity: "9", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "13", Name: "Microwave", Category: "Appliances", Quantity: "0", Status: "Out of Stock", StatusState: "Error" },
                    { ProductID: "14", Name: "Coffee Table", Category: "Furniture", Quantity: "22", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "15", Name: "Air Conditioner", Category: "Appliances", Quantity: "22", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "16", Name: "Study Desk", Category: "Furniture", Quantity: "14", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "17", Name: "Tablet", Category: "Electronics", Quantity: "30", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "18", Name: "TV Stand", Category: "Furniture", Quantity: "4", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "19", Name: "Smartwatch", Category: "Electronics", Quantity: "5", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "20", Name: "Shoe Rack", Category: "Furniture", Quantity: "0", Status: "Out of Stock", StatusState: "Error" },
                    { ProductID: "21", Name: "Keyboard", Category: "Accessories", Quantity: "60", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "22", Name: "Recliner Chair", Category: "Furniture", Quantity: "12", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "23", Name: "Mouse", Category: "Accessories", Quantity: "45", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "24", Name: "Side Table", Category: "Furniture", Quantity: "20", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "25", Name: "Printer", Category: "Electronics", Quantity: "3", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "26", Name: "Dining Chair", Category: "Furniture", Quantity: "10", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "27", Name: "Camera", Category: "Electronics", Quantity: "14", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "28", Name: "Cupboard", Category: "Furniture", Quantity: "2", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "29", Name: "Bluetooth Speaker", Category: "Electronics", Quantity: "0", Status: "Out of Stock", StatusState: "Error" },
                    { ProductID: "30", Name: "Stool", Category: "Furniture", Quantity: "16", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "31", Name: "Monitor", Category: "Electronics", Quantity: "28", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "32", Name: "Drawer Unit", Category: "Furniture", Quantity: "8", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "33", Name: "Projector", Category: "Electronics", Quantity: "11", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "34", Name: "Bench", Category: "Furniture", Quantity: "7", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "35", Name: "Router", Category: "Electronics", Quantity: "19", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "36", Name: "Mattress", Category: "Furniture", Quantity: "13", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "37", Name: "Charger", Category: "Accessories", Quantity: "35", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "38", Name: "Coffee Chair", Category: "Furniture", Quantity: "6", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "39", Name: "External Hard Drive", Category: "Electronics", Quantity: "21", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "40", Name: "Kitchen Cabinet", Category: "Furniture", Quantity: "0", Status: "Out of Stock", StatusState: "Error" },
                    { ProductID: "41", Name: "Gaming Console", Category: "Electronics", Quantity: "9", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "42", Name: "Study Lamp", Category: "Furniture", Quantity: "25", Status: "In Stock", StatusState: "Success" },
                    { ProductID: "43", Name: "Drone", Category: "Electronics", Quantity: "4", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "44", Name: "Rocking Chair", Category: "Furniture", Quantity: "5", Status: "Low Stock", StatusState: "Warning" },
                    { ProductID: "45", Name: "VR Headset", Category: "Electronics", Quantity: "2", Status: "Low Stock", StatusState: "Warning" }
                ]
            }
            let oModel = new sap.ui.model.json.JSONModel(oData);
            this.getView().setModel(oModel);

        },
        onSearch: function (oEvent) {
            let sQuery = oEvent.getSource().getValue();
            let aFilters = [];

            if (sQuery && sQuery.length > 0) {
                aFilters.push(new Filter("Name", FilterOperator.Contains, sQuery));
                aFilters.push(new Filter("Category", FilterOperator.Contains, sQuery));
            }

            let oTable = this.getView().byId("productTable");
            let oBinding = oTable.getBinding("items");
            oBinding.filter(aFilters.length > 0 ? new Filter(aFilters, false) : []); // OR filter
        },
        onAddProduct: function () {
            if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment("productinventory.view.ProductDialog", this);
                this.getView().addDependent(this._oDialog);
            }
            let oNewProduct = {
                ProductID: "",
                Name: "",
                Category: "Electronics",
                Quantity: 0,
                Status: "In Stock",
                StatusState: "Success"
            };

            let oModel = new sap.ui.model.json.JSONModel(oNewProduct);
            this._oDialog.setModel(oModel, "dialog");

            this._oDialog.bindElement("dialog>/");
            this._oDialog.open();
        },
        onEditProduct: function () {
            let oTable = this.byId("productTable");
            let oSelected = oTable.getSelectedItem();
            if (!oSelected) {
                sap.m.MessageToast.show("Please select a product to edit.");
                return;
            }

            if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment("productinventory.view.ProductDialog", this);
                this.getView().addDependent(this._oDialog);
            }
            let oCtx = oSelected.getBindingContext();
            let oProduct = Object.assign({}, oCtx.getObject());

            let oModel = new sap.ui.model.json.JSONModel(oProduct);
            this._oDialog.setModel(oModel, "dialog");

            this._oDialog.bindElement("dialog>/");
            this._oDialog.open();
        },
        onSaveProduct: function () {
            let oDialogModel = this._oDialog.getModel("dialog").getData();
            let oMainModel = this.getView().getModel();
            let aProducts = oMainModel.getProperty("/Products");
            let iIndex = aProducts.findIndex(p => p.ProductID === oDialogModel.ProductID);

            if (iIndex >= 0) {
               
                aProducts[iIndex] = oDialogModel;
            } else {
                aProducts.push(oDialogModel);
            }

            oMainModel.setProperty("/Products", aProducts);
            this._oDialog.close();
            sap.m.MessageToast.show("Product saved successfully!");
        },
        onCancelDialog: function () {
            this._oDialog.close();
        },
        onDeleteProduct: function () {
            MessageBox.confirm("Are you sure you want to delete this product?", {
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        MessageToast.show("Product deleted!");
                    }
                }
            });
        },
        onItemPress: function (oEvent) {
            let oItem = oEvent.getSource();
            let oCtx = oItem.getBindingContext();
            let sProductName = oCtx.getProperty("Name");
            MessageToast.show("You clicked on: " + sProductName);


        }
    });
});