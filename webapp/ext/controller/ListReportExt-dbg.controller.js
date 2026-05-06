sap.ui.controller("com.chobani.zmts_677_coftds.ext.controller.ListReportExt", {

	onInit: function () {
		this.getView().byId("listReport").setProperty("useExportToExcel", true)
	}
});