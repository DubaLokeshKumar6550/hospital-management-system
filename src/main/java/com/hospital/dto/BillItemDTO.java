package com.hospital.dto;

import java.math.BigDecimal;

public class BillItemDTO {

    private String itemDescription;
    private Integer quantity;
    private BigDecimal unitPrice;

    public BillItemDTO() {
    }

    public BillItemDTO(String itemDescription, Integer quantity, BigDecimal unitPrice) {
        this.itemDescription = itemDescription;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }

    public String getItemDescription() {
        return itemDescription;
    }

    public void setItemDescription(String itemDescription) {
        this.itemDescription = itemDescription;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }
}
