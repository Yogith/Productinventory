/*global QUnit*/

sap.ui.define([
	"productinventory/controller/productinventory.controller"
], function (Controller) {
	"use strict";

	QUnit.module("productinventory Controller");

	QUnit.test("I should test the productinventory controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
