package com.purchase;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class PurInsertDB extends HttpServlet {
    private static final long serialVersionUID = 1L;
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException{
    	String material_id = request.getParameter("m_id");
    	String material_name = request.getParameter("m_name");
    	String bill_number = request.getParameter("bill_num");
    	String bill_date = request.getParameter("bill_date");
    	String supplier_name = request.getParameter("sup_name");
    	String GST_num = request.getParameter("gst_num");
    	String quantity = request.getParameter("quantity");
    	String rate_per_unit = request.getParameter("r_p_u");
    	String taxable_amount = request.getParameter("tax_amt");
    	String cgst_percent = request.getParameter("cgst_per");
    	String cgst_amount = request.getParameter("cgst_amt");
    	String sgst_percent = request.getParameter("sgst_per");
    	String sgst_amount = request.getParameter("sgst_amt");
    	String total_gst = request.getParameter("tot_gst");
    	String invoice_amount = request.getParameter("invoice_amt");
    	String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
               
        try {
        	String InsertQuery = "insert into purchase values(1,'" + material_id + "','" + material_name +"','"+ bill_number + "','" + bill_date +"','" + supplier_name + "','"+ GST_num +"','"+ quantity +"','"+ rate_per_unit + "','"+ taxable_amount +"','"+ cgst_percent +"','"+ cgst_amount +"','"+ sgst_percent +"','"+ sgst_amount +"','"+ total_gst +"','"+ invoice_amount +"');"; 
        	Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement statement = con.createStatement();
            statement.executeUpdate(InsertQuery);
            statement.close();
            con.close();
        }catch(Exception e) {
        	response.getWriter().print(e);
        	e.printStackTrace();
        }
    }
}