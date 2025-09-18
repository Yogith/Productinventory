/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["productinventory/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
