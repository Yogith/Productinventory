/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["screen1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
