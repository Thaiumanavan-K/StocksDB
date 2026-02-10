package com.sales;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class SaleInsertDB extends HttpServlet {
    private static final long serialVersionUID = 1L;
    
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException{
    	String material_id = request.getParameter("m_id");
    	String material_name = request.getParameter("m_name");
    	String invoice_number = request.getParameter("invoice_num");
    	String invoice_date = request.getParameter("invoice_date");
    	String buyer_name = request.getParameter("buyer_name");
    	String buyer_GST_num = request.getParameter("buyer_gst_num");
    	String cgst_percent = request.getParameter("cgst_per");
    	String cgst_amount = request.getParameter("cgst_amt");
    	String sgst_percent = request.getParameter("sgst_per");
    	String sgst_amount = request.getParameter("sgst_amt");
    	String total_gst = request.getParameter("tot_gst");
    	String invoice_amount = request.getParameter("invoice_amt");
    	System.out.println("material_id:-"+material_id);
    	
    	
    	String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
        
        
        try {
        	String InsertQuery = "insert into sales values(10,'"+material_id+"','"+material_name+"','"+invoice_number+"','"+invoice_date+"','" +buyer_name + "','"+ buyer_GST_num +"','"+ cgst_percent +"','"+ cgst_amount +"','"+ sgst_percent +"','"+ sgst_amount +"','"+ total_gst +"','"+ invoice_amount +"');"; 
        	Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement statement = con.createStatement();
            statement.executeUpdate(InsertQuery);
            statement.close();
            con.close();
            response.getWriter().print("Inserted");
        	
        }catch(Exception e) {
        	response.getWriter().print(e);
            e.printStackTrace();
        }
        
    }
}