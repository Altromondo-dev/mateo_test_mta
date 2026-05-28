/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"mateo_test_mta/mateo_test_fiori/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
