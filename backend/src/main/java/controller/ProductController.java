package controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import model.Product;
import repository.ProductRepository;

@RestController
@CrossOrigin("*")
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductRepository repo;

    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        return repo.save(product);
    }

    @GetMapping
    public List<Product> getAllProducts() {

        List<Product> products = repo.findAll();

        System.out.println("Products Found = " + products.size());

        return products;
    }

    @GetMapping("/test")
    public String test() {
        return "Controller Working";
    }

    @GetMapping("/{id}")
    public Product getProductById(@PathVariable int id) {
        return repo.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable int id,
                                 @RequestBody Product product) {

        Product existing = repo.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(product.getName());
            existing.setPrice(product.getPrice());
            existing.setCategory(product.getCategory());
            existing.setDescription(product.getDescription());

            return repo.save(existing);
        }

        return null;
    }

    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable int id) {
        repo.deleteById(id);
        return "Product Deleted Successfully";
    }
}