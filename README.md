


# Download CLI
```
npm i -g @nestjs/cli
```

# Create A Project
```
nest new project-name
```

# To add new controller / service / Module
For Best Practices , don't create module , service , controller file manually ( actually you can but ) for  cli give this out of the box , speed wiring and naming convesion 
so for that reason you Command like

nest g {service/controller/module} {name} 
e.g

```
nest g module users
nest g controller users
nest g service users
```
Fine there is Golden rule here ( Order )
First you should be creating a module then controller then service 

Later on when you have grip on each command know how things are wired up  a single command can do thsi all at once including creating DTO as well 

# Pro Way
```
nest g resource users
```

# Module
Module File is Basically use to wire up , It takes an object with four main properties that act as the glue i.e controller ,  providers , imports and exports

# Controller 
@Controller('users') where users can be whatever in our case i am in users controller and basically @ in nest js is used to define a decorator

@GET, @POST , @PUT , @DELETE , @Param("id")





