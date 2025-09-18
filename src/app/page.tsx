"use client";

import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Filter } from "@syncfusion/ej2-react-grids";
import { registerLicense } from "@syncfusion/ej2/base";

registerLicense(
  "Ngo9BigBOggjHTQxAR8/V1JEaF5cXmRCf1FpRmJGdld5fUVHYVZUTXxaS00DNHVRdkdmWXdeeHVTRGJZUEBwVkZWYEk="
);
export default function Home() {
  const data = [
    { OrderID: 10248, CustomerID: "VINET", Freight: 32.38 },
    { OrderID: 10249, CustomerID: "TOMSP", Freight: 11.61 }
  ];

  return (
    <main style={{ padding: 20 }}>
      <h1>Syncfusion Grid Test</h1>
      <GridComponent dataSource={data} allowPaging={true} allowFiltering={true} >
        <ColumnsDirective>
          <ColumnDirective field="OrderID" headerText="Order ID" width="100" textAlign="Right" />
          <ColumnDirective field="CustomerID" headerText="Customer ID" width="120" />
          <ColumnDirective field="Freight" headerText="Freight" width="100" textAlign="Right" />
        </ColumnsDirective>
        <Inject services={[Page,Filter]} />
      </GridComponent>
    </main>
  );
}
